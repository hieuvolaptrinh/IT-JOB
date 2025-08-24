import { Badge } from "@/components/ui/badge";
import { CiLocationOn } from "react-icons/ci";
import Image from "next/image";

const CompanyJobInfo = () => {
  return (
    <div className="p-6 border rounded-lg shadow-md bg-accent/30 grid grid-cols-3 gap-4">
      <div className="col-span-1">
        <div className="flex justify-around col-span-2">
          <Image
            src="/logo-company.jpg"
            alt="Job Image"
            width={100}
            height={100}
          />
          <div>
            <h1>CÔNG TY TNHH L.C.S</h1>
            <p>Flutter Mobile Apps Developer (Android, iOS, Dart)</p>
            <div className="flex space-x-2 mt-2">
              {" "}
              <Badge variant="destructive">
                <CiLocationOn /> Đà nẵng
              </Badge>
              <Badge variant="destructive">
                <CiLocationOn /> 2 ngày trước
              </Badge>
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-2">
        <h2 className="text-lg font-semibold">Mô tả công việc</h2>
        <p className="mt-2 ">
          Chúng tôi đang tìm kiếm một Flutter Mobile Apps Developer có kinh
          nghiệm trong việc phát triển ứng dụng di động cho cả Android và iOS.
          Bạn sẽ làm việc trong một môi trường năng động và sáng tạo, tham gia
          vào việc thiết kế và phát triển các ứng dụng di động chất lượng cao.
        </p>
      </div>
    </div>
  );
};
export default CompanyJobInfo;
