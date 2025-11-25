const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts`);
  return res.json();
};
