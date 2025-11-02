import { useEffect } from "react";
import userApi from "./api/loadUserApi";

const TestCRUD = () => {
  useEffect(() => {
    const testAPI = async () => {
      try {
        // 1️⃣ Tạo user mới
        const created = await userApi.create({ name: "New User", email: "new@mail.com" });
        console.log("Created:", created);

        // 2️⃣ Cập nhật user
        const updated = await userApi.update(created.id, { name: "Updated User", email: "updated@mail.com" });
        console.log("Updated:", updated);

        // 3️⃣ Lấy user theo id
        const fetched = await userApi.getById(created.id);
        console.log("Fetched:", fetched);

        // 4️⃣ Xóa user
        await userApi.delete(created.id);
        console.log("Deleted user with id:", created.id);
      } catch (error) {
        console.log(error);
      }
    };

    testAPI();
  }, []);

  return <h3>Check console for CRUD results</h3>;
};

export default TestCRUD;
