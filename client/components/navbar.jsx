export default function Navbar() {

    return (

        <div className="bg-orange-500 text-white p-4 flex justify-between">

            <h1 className="text-2xl font-bold">
                Munchies
            </h1>

            <div className="flex gap-5">

                <button>Login</button>

                <button>Cart</button>

            </div>

        </div>

    );

}