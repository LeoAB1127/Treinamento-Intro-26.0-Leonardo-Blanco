import AdminForm from './AdminForm';
import Noctiluz from '@/components/svgs/noctiluz.svg'

function AdminLogin() {
  return ( 
    <>
      <main className="lg:h-screen flex">
        <div className="w-[55%] h-full flex flex-col gap-8 items-center justify-center">
          <AdminForm />
        </div>

        <div className="bg-red-900 h-full w-[45%] flex flex-col items-center justify-center">
          <div className="text-pink-300 flex flex-col gap-4 w-fit">
            <Noctiluz className="w-[160px] mx-auto" />
            <h1 className='font-bold text-xl text-center'>Painel de Administrador de Conteúdo<br/> (apenas funcionários PokeLoja)</h1>
          </div>
        </div>
      </main>
    </>
   );
}

export default AdminLogin;