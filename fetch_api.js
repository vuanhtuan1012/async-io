/**
 * @Author: VU Anh Tuan
 * @Date:   2026-08-02 11:05:03
 * @Last Modified by:   VU Anh Tuan
 * @Last Modified time: 2026-08-02 11:08:44
 */

try {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  console.log(`response: ${response}`);
  console.log(response);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} - ${response.statusText}`);
  }
  const users = await response.json();
  console.log("users:");
  console.log(users);
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}