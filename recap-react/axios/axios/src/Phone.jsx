import { Link } from "react-router";

const Phone = ({ d }) => {
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img
                    src={d.image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{d.name}</h2>
                <p>{d.username}</p>
                <div className="card-actions justify-end">
                    <Link className="btn btn-primary" to={`/user/${d.id}`}>view more</Link>
                </div>
            </div>
        </div>
    );
};
export default Phone;