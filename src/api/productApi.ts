import { useMutation } from "@tanstack/react-query";
import api from "./axios";
import { AxiosError } from "axios";
import { redirect } from "react-router-dom";

export async function getProductDetails() {
  try {
    const result = await api.get("/api/products");

    return { message: "Success", data: result.data };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx

        if (err.status === 403) {
          throw redirect("/login");
        }

        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }
    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}

export async function addProduct({
  productName,
  description,
  price,
}: {
  productName: string;
  description: string;
  price: number;
}) {
  try {
    const result = await api.post("/api/products", {
      productName,
      description,
      price,
    });

    console.log(result.data.data);
    return {
      message: "Product Added Successfully",
      data: result.data.data,
    };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }

    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}

export async function updateProduct({
  productName,
  description,
  price,
  productId,
}: {
  productName: string;
  description: string;
  price: number;
  productId: number;
}) {
  try {
    const result = await api.put(`/api/products/${productId}`, {
      productName,
      description,
      price,
    });

    return {
      message: "Product updated successfully",
      data: result.data,
    };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }

    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}

export async function deleteProduct({ productId }: { productId: number }) {
  try {
    const result = await api.delete(`/api/products/${productId}`);

    return {
      message: "Product updated successfully",
      data: result.data,
    };
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response) {
        // Server responded with status != 2xx
        throw new Error(err.response.data?.message || "Login failed");
      } else if (err.request) {
        // Request made but no response
        throw new Error("No response from server");
      } else {
        throw new Error(err.message);
      }
    }

    // Unknown error type
    throw new Error("An unknown error occurred");
  }
}
