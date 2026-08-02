/**
 * @Author: VU Anh Tuan
 * @Date:   2026-08-01 10:28:07
 * @Last Modified by:   VU Anh Tuan
 * @Last Modified time: 2026-08-01 20:06:52
 */

/**
 * Create a Promise
 */
const fetchUser = userId => new Promise(
  (resolve, reject) => {
    if (userId === 1) {
      resolve({
        id: 1,
        username: "John Doe",
        email: "john.doe@example.com"
      });
    } else if (userId === 2) {
      resolve({
        id: 2,
        username: "Sky Walker",
        email: "sky.walker@example.com"
      });
    } else if (userId === 3) {
      resolve({
        id: 3,
        username: "Nova Coder",
        email: "nova.coder@example.com"
      });
    } else {
      reject(Error(`Not found user with id=${userId}!`));
    }
  }
);


// using .then
fetchUser(1)
  .then(data => console.log(data))
  .catch(error => console.log(`${error.name}: ${error.message}`));


  // using await
async function getUser(userId) {
  try {
    const data = await fetchUser(userId);
    console.log(data);
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
getUser(9999);


/**
 * Chain Promises
 */
// .then() methods return a value
const getNumber = num => Promise.resolve(num);

getNumber(5)
  .then(num => {
    console.log(`fetched value: ${num}`);
    return num + 2;
  })
  .then(num => {
    console.log(`value returned from first then: ${num}`);
    return num - 3;
  })
  .then(num => {
    console.log(`value returned from sencond then: ${num}`);
    num *= 4;
    console.log(`result: ${num}`);
  });


// .then() methods return a Promise
fetchUser(1)
  .then(data => {
    console.log(data);
    return fetchUser(2);
  })
  .then(data => {
    console.log(data);
    return fetchUser(3);
  })
  .then(data => {
    console.log(data);
  });


// handle errors
fetchUser(1)
  .then(data => {
    console.log(data);
    return fetchUser(9999);
  })
  .then(data => {
    console.log(data);
    return fetchUser(3);
  })
  .then(data => {
    console.log(data);
  })
  .catch(error => console.log(`${error.name}: ${error.message}`));