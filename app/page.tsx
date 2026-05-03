import Image from "next/image";
import { Card, response } from "@/components/card";
import { Counter } from "@/components/counter";

export default function Home() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h1 className="text-2xl font-bold mb-6">Card Grid</h1>

      <div className="
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-6
      ">
        {response.results.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            body={item.body}
            image={item.image}
          />
        ))}
      </div>

      <div>
      <Counter />
      </div>

    </div>

    
  );
}
