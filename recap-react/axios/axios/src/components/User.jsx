import { useParams } from "react-router";

const User = () => {
    const { id } = useParams();
    // console.log(id);
    return (
        <div>
            user id {id};
        </div>
    );
};
export default User;