import React, { useState } from "react";
import { PlusIcon, LogOutIcon, PackageIcon } from "lucide-react";
import { Button } from "../component/Button";
import { Input } from "../component/Input";
import { Modal } from "../component/Modal";

import ProductTable from "../component/ProductTable";
import { useProductStore, type ProductType } from "../store/useProductStore";
import { useMutation } from "@tanstack/react-query";
import { addProduct, deleteProduct, updateProduct } from "../api/productApi";
import { toast } from "sonner";
import { logoutUser } from "../api/loginApi";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export function Dashboard() {
  const { setProducts, products, setIsLoading, isLoading } = useProductStore();
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<ProductType>>({});

  //mutations

  const addProductMutation = useMutation({
    mutationFn: async ({
      productName,
      description,
      price,
    }: {
      productName: string;
      description: string;
      price: number;
    }) => {
      const result = await addProduct({ productName, description, price });

      setProducts([...products, result.data[0]]);
    },
    onMutate() {
      setIsLoading(true);
    },
    onSuccess: () => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      toast.success("Product added successfully!");
    },
    onError: (err) => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      toast.error(`Error: ${err.message}`);
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({
      productName,
      description,
      price,
      productId,
    }: {
      productName: string;
      description: string;
      price: number;
      productId: number;
    }) => {
      await updateProduct({ productName, description, price, productId });
    },
    onMutate() {
      setIsLoading(true);
    },
    onSuccess: (data) => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      toast.success("Product updated successfully!");
      setIsEditModalOpen(false);
    },
    onError: (err) => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      setIsEditModalOpen(false);
      toast.error(`Something went wrong Error messsage: ${err.message}`);
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async ({ productId }: { productId: number }) => {
      await deleteProduct({ productId });
    },
    onMutate() {
      setIsLoading(true);
    },
    onSuccess: (data) => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      toast.success("Product deleted successfully!");
      setIsEditModalOpen(false);
    },
    onError: (err) => {
      setIsLoading(false);
      setIsAddModalOpen(false);
      setIsEditModalOpen(false);
      toast.error(`Something went wrong Error messsage: ${err.message}`);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await logoutUser();
    },
    onMutate() {
      toast.dismiss("Logging out...");
    },
    onSuccess: () => {
      localStorage.removeItem("auth-storage");
      logout();
      navigate("/login");
      toast.success("Logged out successfully.");
    },
    onError: (err) => {
      toast.error(`Something went wrong Error messsage: ${err.message}`);
    },
  });

  //end of mutations

  //helper functions
  const handleOpenAdd = () => {
    setFormData({
      productName: "",
      description: "",
      price: 0,
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (product: ProductType) => {
    setFormData(product);
    setIsEditModalOpen(true);
  };

  const handleOpenView = (product: ProductType) => {
    setFormData(product);
    setIsViewModalOpen(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: ProductType = {
      id: Number(formData.id),
      productName: String(formData.productName) || "",
      description: String(formData.description) || "",
      price: Number(formData.price) || 0,
    };

    addProductMutation.mutate({
      productName: newProduct.productName,
      description: newProduct.description,
      price: newProduct.price,
    });
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    //prepare data
    const updateProduct: ProductType = {
      productId: Number(formData.id),
      productName: String(formData.productName) || "",
      description: String(formData.description) || "",
      price: Number(formData.price) || 0,
    };

    //call mutate function for update
    updateProductMutation.mutate({
      productId: updateProduct.productId!,
      productName: updateProduct.productName,
      description: updateProduct.description,
      price: updateProduct.price,
    });

    //update state
    const updatedProduct = products.map((product) => {
      if (product.id === updateProduct.productId) {
        return {
          id: updateProduct.productId,
          productName: updateProduct.productName,
          description: updateProduct.description,
          price: updateProduct.price,
        };
      } else {
        return product;
      }
    });

    setProducts(updatedProduct);
  };

  const handleDeleteClick = (product: ProductType) => {
    deleteProductMutation.mutate({
      productId: Number(product.id),
    });

    const updateProductList = products.filter((item) => item.id !== product.id);

    setProducts(updateProductList);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <PackageIcon className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Inventory</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => logoutMutation.mutate()}
            className="text-gray-500"
          >
            <LogOutIcon className="w-4 h-4 mr-2" />
            Sign out
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <Button onClick={handleOpenAdd}>
            <PlusIcon className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>

        <ProductTable
          handleOpenEdit={handleOpenEdit}
          handleDeleteClick={handleDeleteClick}
          handleOpenView={handleOpenView}
          isLoadingDelete={isLoading}
        />
      </main>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Product"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <Input
            label="Product Name"
            required
            value={formData.productName || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                productName: e.target.value,
              })
            }
            placeholder="e.g. Minimalist Desk Lamp"
          />
          <Input
            label="Price"
            type="number"
            value={formData.price || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                price: parseFloat(e.target.value),
              })
            }
            placeholder="0.00"
          />
          <Input
            label="Description"
            multiline
            value={formData.description || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            placeholder="Brief description of the product..."
          />
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Add Product
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Product"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <Input
            label="Product Name"
            required
            value={formData.productName || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                productName: e.target.value,
              })
            }
          />
          <Input
            label="Price"
            type="number"
            value={formData.price || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                price: parseFloat(e.target.value),
              })
            }
          />
          <Input
            label="Description"
            multiline
            value={formData.description || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
          />
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="View Product"
      >
        <form className="space-y-4">
          <Input
            label="Product Name"
            required
            value={formData.productName || ""}
            readOnly
          />
          <Input
            label="Price"
            type="number"
            step="0.01"
            min="0"
            required
            value={formData.price || ""}
            readOnly
          />
          <Input
            label="Description"
            multiline
            value={formData.description || ""}
            readOnly
          />
          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsViewModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
