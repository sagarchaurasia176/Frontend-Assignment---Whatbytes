import Sidebar from './components/filters/Sidebar';

const Page = () => {
  return (
    <div className="container mx-auto px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Product Listing</h2>
          <p className="text-gray-600">Products will be displayed here soon...</p>
        </div>
      </div>
    </div>
  );
};

export default Page;