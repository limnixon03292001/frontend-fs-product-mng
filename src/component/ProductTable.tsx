import { useAuthStore } from "../store/useAuthStore";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { getProductDetails } from "../api/productApi";
import { Suspense, useEffect } from "react";
import { useProductStore, type ProductType } from "../store/useProductStore";
import { Edit2Icon, PackageIcon, Trash2Icon, View } from "lucide-react";
import { Button } from "./Button";
import Loading from "./Loading";

interface ProductTableType {
  handleOpenEdit: any;
  handleDeleteClick: any;
  handleOpenView: any;
  isLoadingDelete: boolean;
}

export default function ProductTable({
  handleOpenEdit,
  handleDeleteClick,
  isLoadingDelete,
  handleOpenView,
}: ProductTableType) {
  const setProducts = useProductStore((state) => state.setProducts);
  const products = useProductStore((state) => state.products);

  const { status, data, error, isLoading } = useSuspenseQuery({
    queryKey: ["getProducts"],
    queryFn: getProductDetails,
  });

  useEffect(() => {
    if (!isLoading && data) {
      setProducts(data?.data?.data); // store in Zustand
    }
  }, [isLoading, data, setProducts]);

  //   if (isLoading) return <p>Loading...</p>;

  //   if (error) return <p>Error: {error.message}</p>;

  // Sync data to Zustand when available

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50/50">
            <tr>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Product Name
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Price
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>

          <Suspense fallback={<Loading />}>
            <TableBody
              products={products}
              handleDeleteClick={handleDeleteClick}
              handleOpenEdit={handleOpenEdit}
              isLoadingDelete={isLoadingDelete}
              handleOpenView={handleOpenView}
            />
          </Suspense>
        </table>
      </div>
    </div>
  );
}

interface TableBodyType extends ProductTableType {
  products: ProductType[];
}

function TableBody({
  products,
  handleOpenEdit,
  handleDeleteClick,
  handleOpenView,
  isLoadingDelete,
}: TableBodyType) {
  return (
    <tbody className="bg-white divide-y divide-gray-200">
      {products.length === 0 ? (
        <tr>
          <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
            <PackageIcon className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p>No products found.</p>
          </td>
        </tr>
      ) : (
        products.map((product: ProductType) => (
          <tr
            key={product.id}
            className="hover:bg-gray-50/50 transition-colors group"
          >
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm font-medium text-gray-900">
                {product.productName}
              </div>
              <div className="text-sm text-gray-500 md:hidden truncate max-w-[200px]">
                {product.description}
              </div>
            </td>
            <td className="px-6 py-4 hidden md:table-cell">
              <div className="text-sm text-gray-500 max-w-md truncate">
                {product.description}
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm font-medium text-gray-900">
                ₱ {product.price}
              </div>
            </td>

            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <div className="flex items-center justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleOpenView(product)}
                  className="h-8 w-8 p-0 rounded-full"
                >
                  <View className="w-4 h-4" />
                  <span className="sr-only">View</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleOpenEdit(product)}
                  className="h-8 w-8 p-0 rounded-full"
                >
                  <Edit2Icon className="w-4 h-4" />
                  <span className="sr-only">Edit</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  disabled={isLoadingDelete}
                  onClick={() => handleDeleteClick(product)}
                  className="h-8 w-8 p-0 rounded-full text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2Icon className="w-7 h-5" />
                  <span className="sr-only">Delete</span>
                </Button>
              </div>
            </td>
          </tr>
        ))
      )}
    </tbody>
  );
}
