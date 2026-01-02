export const Button = () => {
  return (
    <button className="relative group flex justify-center items-center gap-2 text-white border-2 border-white/20 rounded-full  overflow-hidden cursor-pointer">
      <Box />
      <span className="pl-10 px-2 py-2 z-10 inline-block group-hover:-translate-x-8 transition-all duration-500 ">Talk to Rachit</span>
    </button>
  );
};

export const Box = () => {
  return (
    <div className="absolute left-1 mx-auto transition-all duration-500 bg-red-500 size-8 rounded-full p-1 flex flex-col justify-center items-center gap-px group-hover:left-[calc(100%-34px)] group-hover:rotate-180 group-hover:bg-sky-500 group-hover:rounded-full">
      <div className="flex gap-px ">
        <Bubble />
        <Bubble />
        <Bubble highlight/>
        <Bubble />
        <Bubble />
      </div>
      <div className="flex gap-px ">
        <Bubble />
        <Bubble />
        <Bubble />
        <Bubble highlight/>
        <Bubble />
      </div>
      <div className="flex gap-px ">
        <Bubble highlight/>
        <Bubble highlight/>
        <Bubble highlight/>
        <Bubble highlight/>
        <Bubble highlight/>
      </div>
      <div className="flex gap-px ">
        <Bubble />
        <Bubble />
        <Bubble  />
        <Bubble highlight/>
        <Bubble />
      </div>
      <div className="flex gap-px ">
        <Bubble />
        <Bubble />
        <Bubble highlight/>
        <Bubble />
        <Bubble />
      </div>
    </div>
  );
};

export const Bubble = ({highlight} : {highlight?:boolean}) => {
  return <span className={`size-1 inline-block animate-pulse rounded-full shrink-0 ${highlight ? 'bg-white' : 'bg-white/25'}`}></span>;
};
