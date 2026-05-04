import { User } from "@/interface/response/test.interface";
import { Button, Input } from "@heroui/react";
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";

const Test = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [angka, setAngka] = useState(0);

  const increment = () => {
    setAngka((prev) => prev + 1);
  };
  const decrement = () => {
    if (angka === 0) return;
    setAngka((prev) => prev - 1);
  };

  const palindrome = (str: string) => {
    const cleanedText = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleanedText === cleanedText.split("").reverse().join("");
  };

  console.log(palindrome("kasur? rusak"));

  const fizzBuzz = () => {
    let text = "";
    for (let i = 1; i <= 15; i++) {
      if (i % 3 === 0 && i % 5 === 0) {
        text += "FizzBuzz ";
      } else if (i % 3 === 0) {
        text += "Fizz ";
      } else if (i % 5 === 0) {
        text += "Buzz ";
      } else {
        text += i + " ";
      }
    }
    return text.trim();
  };

  console.log(fizzBuzz());

  const rows = 5;
  for (let i = 1; i <= rows; i++) {
    console.log("*".repeat(i));
  }
  for (let i = rows; i >= 1; i--) {
    console.log("*".repeat(i));
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 3000));

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response?.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const filteredUsers = users.filter((user) =>
    user?.name?.toLowerCase().includes(debouncedSearch.toLowerCase()),
  );

  const transactions = [
    { id: 1, category: "Food", amount: 50 },
    { id: 2, category: "Transport", amount: 100 },
    { id: 3, category: "Food", amount: 30 },
    { id: 4, category: "Utilities", amount: 80 },
    { id: 5, category: "Transport", amount: 20 },
  ];

  interface td {
    id: number;
    category: string;
    amount: number;
  }
  const sumByCategory = (data: td[]) => {
    return data?.reduce(
      (acc, curr) => {
        acc[curr?.category] = acc?.category || 0 + curr?.amount;
        return acc;
      },
      {} as Record<string, number>,
    );
  };

  console.log(sumByCategory(transactions));

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-xl font-semibold">Loading...</div>
        <div className="text-gray-500">Please wait ...</div>
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <section className="w-4xl border rounded-xl mx-auto flex flex-col mt-10">
      <div className="flex gap-2 items-center">
        <Button onPress={decrement}>-</Button>
        <p>{angka}</p>
        <Button onPress={increment}>+</Button>
      </div>
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        className="w-full"
        placeholder="Search by name..."
      />

      {search !== debouncedSearch && (
        <p className="text-sm text-gray-500 mt-1">Typing... (waiting 1s)</p>
      )}

      <div className="mt-4">
        <p className="text-sm text-gray-600 mb-2 p-3">
          Found {filteredUsers.length} users
        </p>

        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user?.id}
              className="p-2 border-b flex gap-2 items-center"
            >
              <FaUser />
              <p className="font-medium">{user?.name}</p>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-gray-500">
            <p>User not found for "{debouncedSearch}"</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Test;
