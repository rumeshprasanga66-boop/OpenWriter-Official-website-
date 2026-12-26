async function buildOptionsResponse() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    }
  });
}
async function buildModelsResponse(models) {
  return new Response(JSON.stringify({
    object: "list",
    data: models.filter((id) => !id.startsWith("alpha-")).map((id) => ({
      id,
      object: "model",
      created: Math.floor(Date.now() / 1e3),
      owned_by: "openwriter"
    }))
  }), {
    headers: {
      "Content-Type": "application/json"
    }
  });
}
export {
  buildOptionsResponse as a,
  buildModelsResponse as b
};
