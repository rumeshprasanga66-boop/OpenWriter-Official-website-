const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};
async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: cors
  });
}
export {
  OPTIONS
};
