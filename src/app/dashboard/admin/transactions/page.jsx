"use client";
import { useEffect, useState } from "react";
import {CreditCard, Search, CalendarDays, Wallet} from "lucide-react";
import { getBookings } from "@/lib/api/all-properties/booking";
// import { getTransactions } from "@/lib/api/booking";


export default function AdminTransactionsPage() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                // const data = await getTransactions();
                const data = await getBookings();
                setTransactions(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        fetchTransactions();
    }, []);

    
    const filteredTransactions = transactions.filter((item) =>
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.tenantName?.toLowerCase().includes(search.toLowerCase()) ||
        item.ownerName?.toLowerCase().includes(search.toLowerCase())
    );

    const totalRevenue = transactions.reduce(
        (sum, item) => sum + Number(item.payAmount || item.amount || 0),
        0
    );

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    
    return (
        <div className="min-h-screen">

            {/* Header */}
            <div className="bg-base-100 rounded-3xl border border-base-300 p-6 shadow-sm mb-6 flex justify-between items-center flex-wrap gap-3">

                <div>
                    <h1 className="text-3xl font-black flex items-center gap-3">
                        <CreditCard className="text-primary" />
                        Transactions
                    </h1>

                    <p className="text-sm text-neutral-500 mt-1">
                        Monitor all successful payment transactions.
                    </p>
                </div>

                <div className="badge badge-primary badge-lg">
                    {transactions.length} Transactions
                </div>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-2 gap-5 mb-6">

                <div className="bg-base-100 rounded-2xl p-5 border border-base-300 shadow-sm">
                    <p className="text-neutral-500">
                        Total Transactions
                    </p>

                    <h2 className="text-3xl font-black">
                        {transactions.length}
                    </h2>
                </div>

                <div className="bg-base-100 rounded-2xl p-5 border border-base-300 shadow-sm">
                    <p className="text-neutral-500">
                        Total Revenue
                    </p>

                    <h2 className="text-3xl font-black text-primary flex items-center gap-2">
                        <Wallet size={24} />
                        ৳ {totalRevenue.toLocaleString()}
                    </h2>
                </div>

            </div>

            {/* Search */}
            <div className="bg-base-100 rounded-2xl border border-base-300 p-4 shadow-sm mb-6">

                <label className="input input-bordered flex items-center gap-2 rounded-xl">

                    <Search size={18} />

                    <input
                        type="text"
                        className="grow"
                        placeholder="Search by title, tenant name, owner name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </label>

            </div>

            {/* Table */}
            <div className="bg-base-100 rounded-3xl border border-base-300 overflow-hidden shadow-sm">

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Property Name</th>
                                <th>Tenant Name</th>
                                <th>Owner Name</th>
                                <th>Amount</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTransactions.map((item) => (
                                <tr key={item._id}>

                                    <td>
                                        <span className="font-mono text-xs">
                                            {item.transactionId}
                                        </span>
                                    </td>

                                    <td>
                                        <span className="font-semibold">
                                            {item.title}
                                        </span>
                                    </td>

                                    <td>
                                        {item?.tenantName}
                                    </td>

                                    <td>
                                        {item.ownerName || "N/A"}
                                    </td>

                                    <td className="font-bold text-primary">
                                        ৳ {item.payAmount || item.amount || item.rentAmount}
                                    </td>

                                    <td>
                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={15} />
                                            {item.bookingDate}
                                        </div>
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            </div>
        </div>
    );
}

