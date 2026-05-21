export default function LoginPage() {

    return (

        <div className="flex justify-center items-center h-screen">

            <div className="bg-white shadow-lg p-8 rounded-xl w-[400px]">

                <h1 className="text-3xl font-bold mb-5">

                    Login

                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-3 w-full mb-4 rounded-lg"
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-3 w-full mb-4 rounded-lg"
                />

                <button
                    className="bg-orange-500 text-white w-full p-3 rounded-lg"
                >
                    Login
                </button>

            </div>

        </div>

    );

}