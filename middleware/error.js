// * To handle errors in one place 

export default function (err, req, res, next) {
  console.log(
    `Error code: ${err.status ? err.status : 500}, ${
      err.message ? err.message : "Uknown error occured."
    }`
  );
  return res
    .status(err.status ? err.status : 500)
    .send(err.message ? err.message : "Uknown error occured.");
}
