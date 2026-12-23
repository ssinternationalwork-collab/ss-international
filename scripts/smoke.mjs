const base = process.env.SSI_TEST_BASE_URL || "http://127.0.0.1:3100";
const tests = [
  { name: "Homepage", path: "/", status: 200 },
  { name: "Contact page", path: "/contact", status: 200 },
  { name: "Products page", path: "/products", status: 200 },
  { name: "Industries page", path: "/industries", status: 200 },
  { name: "Customer registration page", path: "/customer-registration", status: 200 },
  { name: "Quality Assurance removed", path: "/quality-assurance", status: 404 },
  { name: "Reject invalid enquiry", path: "/api/enquiries", status: 400, method: "POST", body: {} },
  { name: "Do not fake enquiry delivery without credentials", path: "/api/enquiries", status: 503, method: "POST", body: { source: "homepage", name: "Website Test", company: "Test Company", email: "test@example.com", message: "This is a valid enquiry test payload." } },
  { name: "Reject invalid registration", path: "/api/customer-registration", status: 400, method: "POST", body: {} },
  { name: "Reject invalid file upload", path: "/api/customer-registration/upload", status: 400, method: "POST", body: {} },
];
let failed = 0;
for (const test of tests) {
  const options = test.method ? {
    method: test.method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(test.body),
  } : {};
  try {
    const response = await fetch(base + test.path, { ...options, redirect: "manual", signal: AbortSignal.timeout(15000) });
    if (response.status === test.status) console.log("PASS", test.name, response.status);
    else { console.error("FAIL", test.name, "expected", test.status, "got", response.status); failed++; }
  } catch (error) {
    console.error("FAIL", test.name, error.message);
    failed++;
  }
}
if (failed) process.exitCode = 1;
