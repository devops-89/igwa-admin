const baseUrl = process.env.NEXT_PUBLIC_API_URL;
const adminPythonUrl=process.env.NEXT_PUBLIC_PYTHON_API_URL
export const serverConstants = {
  userAPIUrl: baseUrl + "/users",
  authAPIUrl:baseUrl + "/auth",
  chatPythonUrl:adminPythonUrl + "/chat/admin"
};
