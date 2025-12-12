import Image from "next/image";

const HotJob = ({ props }: any) => {
  return (
    <div>
      <div className="border rounded-xl shadow-md p-4 flex flex-col items-center bg-card">
        <Image src={props.logo} alt={props.company} width={100} height={60} className="mb-3" />
        <h3 className="font-semibold text-center">{props.position}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {props.company}
        </p>
        <div className="flex gap-2 mt-2 flex-wrap">
          {props.skills.map((s: any, i: any) => (
            <span
              key={i}
              className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
export default HotJob;
