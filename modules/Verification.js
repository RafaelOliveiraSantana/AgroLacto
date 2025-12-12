
export default async function verification(id) {
  const result = await fetch("http://localhost:3000/balance")
    .then(res => res.json());

  const endItem = result[result.length - 1];

  return endItem.id !== id
}
