import Link from "next/link";

export default function StoreCard({ store }) {

    return (

        <Link href={`/store/${store._id}`}>

            <div className="bg-white border border-amber-100 p-4 rounded-lg shadow-sm cursor-pointer hover:-translate-y-1 hover:shadow-lg duration-200">

                <img
                    src="https://placehold.co/600x400/ea580c/fff7ed?text=Munchies"
                    alt={store.storeName}
                    className="rounded-lg h-[200px] w-full object-cover"
                />

                <h2 className="text-xl font-bold mt-3 text-[#2f1b12]">

                    {store.storeName}

                </h2>

                <p className="text-[#7c2d12]">

                    {store.hostel}

                </p>

                <p className="text-[#7c2d12]">

                    Room {store.roomNumber}

                </p>

            </div>

        </Link>

    );

}
