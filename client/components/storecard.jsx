export default function StoreCard({ store }) {

    return (

        <div className="bg-white p-4 rounded-xl shadow-md">

            <img
                src="/store.jpg"
                className="rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">

                {store.storeName}

            </h2>

            <p className="text-gray-500">

                {store.hostel}

            </p>

        </div>

    );

}