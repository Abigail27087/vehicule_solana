import { useEffect, useState } from "react";
import * as client from "../client";

export default function SolanaActions() {
  const [data, setData] = useState<any[]>([]);

  const handleCreate = async () => {
    try {
      const res = await client.RegisterVehicle(); // 👈 usa tu función real
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  };

  const loadData = async () => {
    try {
      const res = await client.getVehicles(); // 👈 usa tu función real
      setData(res || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Vehículos</h2>

      <button onClick={handleCreate}>
        Crear vehículo
      </button>

      <ul>
        {data.map((item, i) => (
          <li key={i}>{JSON.stringify(item)}</li>
        ))}
      </ul>
    </div>
  );
}