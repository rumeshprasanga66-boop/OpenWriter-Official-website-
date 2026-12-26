import { fA as i18n, fZ as localeFromRequest, aL as AWS, bb as Resource } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function login() {
  const url = Resource.SALESFORCE_INSTANCE_URL.value.replace(/\/$/, "");
  const clientId = Resource.SALESFORCE_CLIENT_ID.value;
  const clientSecret = Resource.SALESFORCE_CLIENT_SECRET.value;
  const params = new URLSearchParams({
    grant_type: "client_credentials",
    client_id: clientId,
    client_secret: clientSecret
  });
  const res = await fetch(`${url}/services/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: params.toString()
  }).catch((err) => {
    console.error("Failed to fetch Salesforce access token:", err);
  });
  if (!res) return;
  if (!res.ok) {
    console.error("Failed to fetch Salesforce access token:", res.status, await res.text());
    return;
  }
  const data = await res.json();
  if (!data.access_token) {
    console.error("Salesforce auth response did not include an access token");
    return;
  }
  return {
    token: data.access_token,
    url: data.instance_url ?? url
  };
}
async function createLead(input) {
  const auth = await login();
  if (!auth) return false;
  const res = await fetch(`${auth.url}/services/data/v59.0/sobjects/Lead`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${auth.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      LastName: input.name,
      Company: input.company?.trim() || "Website",
      Email: input.email,
      Phone: input.phone ?? null,
      Title: input.role,
      Description: input.message,
      LeadSource: "Website"
    })
  }).catch((err) => {
    console.error("Failed to create Salesforce lead:", err);
  });
  if (!res) return false;
  if (!res.ok) {
    console.error("Failed to create Salesforce lead:", res.status, await res.text());
    return false;
  }
  return true;
}
const EMAIL_OCTOPUS_LIST_ID = "1b381e5e-39bd-11f1-ba4a-cdd4791f0c43";
function splitFullName(fullName) {
  const parts = fullName.trim().split(/\s+/).filter((p) => p.length > 0);
  if (parts.length === 0) return {
    firstName: "",
    lastName: ""
  };
  if (parts.length === 1) return {
    firstName: parts[0],
    lastName: ""
  };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" ")
  };
}
function subscribe(email, fullName) {
  const name = splitFullName(fullName);
  const fields = {};
  if (name.firstName) fields.FirstName = name.firstName;
  if (name.lastName) fields.LastName = name.lastName;
  const payload = {
    email_address: email
  };
  if (Object.keys(fields).length) payload.fields = fields;
  return fetch(`https://api.emailoctopus.com/lists/${EMAIL_OCTOPUS_LIST_ID}/contacts`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${Resource.EMAILOCTOPUS_API_KEY.value}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  }).then(async (res) => {
    if (!res.ok) {
      console.error("EmailOctopus subscribe failed:", res.status, res.statusText, await res.text());
      return false;
    }
    return true;
  }, (err) => {
    console.error("Failed to subscribe enterprise email:", err);
    return false;
  });
}
async function POST(event) {
  const dict = i18n(localeFromRequest(event.request));
  try {
    const body = await event.request.json();
    const trap = typeof body.alias === "string" ? body.alias.trim() : "";
    if (trap) {
      return Response.json({
        success: true,
        message: dict["enterprise.form.success.submitted"]
      }, {
        status: 200
      });
    }
    if (!body.name || !body.role || !body.email || !body.message) {
      return Response.json({
        error: dict["enterprise.form.error.allFieldsRequired"]
      }, {
        status: 400
      });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return Response.json({
        error: dict["enterprise.form.error.invalidEmailFormat"]
      }, {
        status: 400
      });
    }
    const emailContent = `
${body.message}<br><br>
--<br>
${body.name}<br>
${body.role}<br>
${body.company ? `${body.company}<br>` : ""}${body.email}<br>
${body.phone ? `${body.phone}<br>` : ""}`.trim();
    const [lead, mail, octopus] = await Promise.all([createLead({
      name: body.name,
      role: body.role,
      company: body.company,
      email: body.email,
      phone: body.phone,
      message: body.message
    }).catch((err) => {
      console.error("Failed to create Salesforce lead:", err);
      return false;
    }), AWS.sendEmail({
      to: "contact@anoma.ly",
      subject: `Enterprise Inquiry from ${body.name}`,
      body: emailContent,
      replyTo: body.email
    }).then(() => true, (err) => {
      console.error("Failed to send enterprise email:", err);
      return false;
    }), subscribe(body.email, body.name)]);
    if (!lead && !mail && !octopus) {
      if (false) ;
      console.error("Enterprise inquiry delivery failed", {
        email: body.email
      });
      return Response.json({
        error: dict["enterprise.form.error.internalServer"]
      }, {
        status: 500
      });
    }
    return Response.json({
      success: true,
      message: dict["enterprise.form.success.submitted"]
    }, {
      status: 200
    });
  } catch (error) {
    console.error("Error processing enterprise form:", error);
    return Response.json({
      error: dict["enterprise.form.error.internalServer"]
    }, {
      status: 500
    });
  }
}
export {
  POST
};
