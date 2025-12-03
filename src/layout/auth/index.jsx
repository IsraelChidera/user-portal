import logo from './../../assets/img/logo.svg'
import authBg from './../../assets/img/authbg.jpg'

const AuthLayout = ({children}) => {
  return (
    <div className="h-screen bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 h-full">
        <div className="h-dvh pt-10 pb-20 px-5 lg: px-auto xl:pl-20 2xl:pl-40">
          <img src={logo} alt="Logo" className="w-20 lg:w-24 h-auto"/>
          <div className="mt-3 lg:mt-10">
            {children}
          </div>
        </div>
        <div className="h-full p-6 hidden lg:block">
          <div className="h-full w-full bg-cover bg-no-repeat rounded-[20px] overflow-hidden"
               style={{backgroundImage: `url(${authBg})`, backgroundPosition: "center top" }}>
            <div className="h-full w-full flex flex-col justify-end items-end">
              <div className="bg-white/20 backdrop-blur-lg p-10 3xl:p-16 max-h-max">
                <p className="text-white font-bold text-2xl 3xl:text-3xl 3xl:w-4/5 3xl:leading-[1.5]">
                  “PMAT has saved us thousands of hours in logistics
                  and contracting. We now have a clear, well defined
                  path from procurement to onboarding.”
                </p>

                <p className="mt-7 text-white font-bold text-2xl">
                  Julia Nze
                </p>
                <p className="mt-1 text-white text-base"> Managing Partner, Blue Tower Estates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout