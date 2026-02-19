import Image from "next/image";

export default function Home() {
  return (
    <div className="h-[90dvh] flex justify-center items-center bg-white p-5 gap-5 ">
      <div
  className="absolute inset-0 -z-10 size-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"
></div>
      <div className="bg-orange-400 h-full w-[50%] rounded-lg flex justify-center items-center flex-col">  
        <p>Titulo</p>
        <p>subtitulo</p>
        <p>descripcion</p>
        <div>blister de redes sociales</div>
      </div>
      <div className="bg-orange-400 h-full w-[50%] rounded-lg flex justify-center items-center">
        <p>Esta es la seccion de la foto</p>
      </div>
    </div>
  );
}
