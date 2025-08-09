import { useLoaderData } from "react-router-dom";

const UserDEtails = () => {
  const user = useLoaderData();
  const { name, email, website } = user;

  return (
    <div>
      <h2>Details about user: {name}</h2>
      <p>Email :{email}</p>
      <p>Website :{website}</p>
    </div>
  );
};

export default UserDEtails;