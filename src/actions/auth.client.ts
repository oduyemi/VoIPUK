// src/lib/auth.client.ts
"use client"

import axios from "axios";
export const loginUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    email,
    password,
  });

  const { token, user } = res.data;

  const normalizedUser = {
    ...user,
    _id: user.id,
  };

  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
  }

  return { user: normalizedUser, token };
};
