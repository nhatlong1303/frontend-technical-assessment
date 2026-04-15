const Page = () => {
  return (
    <div className="size-full flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Check cache</h1>
      <p className="text-sm text-gray-400 max-w-md text-center">
        Trang này được dùng để kiểm tra cache, điều hướng trở lại Trang tổng
        quan và danh sách người dùng sẽ tải ngay lập tức từ bộ nhớ đệm mà không
        cần tải lại.
      </p>
    </div>
  );
};

export default Page;
