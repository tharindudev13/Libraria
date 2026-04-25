import { ShieldCheck, Mail, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Alert } from "../components/Alert";

function AdminLogin() {

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const navigate = useNavigate()
  const [error,setError] = useState('')


	const validateLogin = async(email,password) => {
		try{
			const response = await fetch('http://localhost:8090/api/v1/admin/login',{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({email,password})
			})

			if(response.status == 200){
				const token = await response.text()
				localStorage.setItem('admin_token',token)
				navigate('/admin')
			}
			else if(response.status == 403){
				setError("Admin Access Required...")
				setTimeout(() => setError(''),5000)
			}else{
				setError("Invalid Credentials. Please Try Again.")
              	setTimeout(() => setError(''), 5000)
			}

		}catch(error){
			console.error("Error validating login:", error);
            return false;
		}
	}

	return (
		<div className="relative min-h-[85vh] overflow-hidden bg-linear-to-b from-[#f7fbff] via-[#f2f8ff] to-[#ecf5ff] px-4 py-10 md:py-16">
			<div className="pointer-events-none absolute -left-16 top-10 h-52 w-52 rounded-full bg-[#bfdcff]/40 blur-3xl" />
			<div className="pointer-events-none absolute -right-16 bottom-8 h-56 w-56 rounded-full bg-[#d9f0ff]/70 blur-3xl" />

			<div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-[#d6e7fb] bg-white/95 shadow-[0_30px_60px_-30px_rgba(27,77,132,0.45)]">
				<div className="grid md:grid-cols-2">
					<section className="hidden bg-[#eaf4ff] p-8 md:flex md:flex-col md:justify-between md:p-10">
						<div>
							<span className="inline-flex items-center gap-2 rounded-full border border-[#bdd8f8] bg-white/75 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-[#2f5f92] uppercase">
								<ShieldCheck size={14} />
								Admin Access
							</span>
							<h1 className="mt-6 text-3xl font-semibold leading-tight text-[#123a63]">
								Libraria Control Desk
							</h1>
							<p className="mt-4 max-w-sm text-sm leading-relaxed text-[#426a91]">
								Manage lends, monitor activity, and keep your library operations organized from one secure dashboard.
							</p>
						</div>

						<div className="rounded-2xl border border-[#d2e6fc] bg-white px-5 py-4">
							<p className="text-xs font-medium tracking-[0.08em] text-[#4f7aa6] uppercase">
								Quick tip
							</p>
							<p className="mt-2 text-sm text-[#2c5176]">
								Use your dedicated administrator credentials to continue to the panel.
							</p>
						</div>
					</section>

					<section className="p-6 sm:p-8 md:p-10">
						<div className="mx-auto w-full max-w-md">
							<div className="mb-8 text-left">
								<p className="text-xs font-semibold tracking-widest text-[#5c84ad] uppercase">Admin Login</p>
								<h2 className="mt-2 text-2xl font-semibold text-[#183f67]">Welcome back</h2>
								<p className="mt-2 text-sm text-[#5f7f9f]">Sign in to enter the admin panel.</p>
							</div>

							<form className="space-y-5" noValidate>
								<Alert message={error} />
								<div>
									<label className="mb-2 block text-sm font-medium text-[#294e73]">Admin Email</label>
									<div className="relative">
										<Mail size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7ea0c2]" />
										<input
											type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
											placeholder="admin@libraria.com"
											className="w-full rounded-xl border border-[#d0e0f3] bg-[#fbfdff] py-3 pl-10 pr-3 text-sm text-[#21496f] outline-none transition focus:border-[#6ea7de] focus:ring-4 focus:ring-[#d9ebff]"
										/>
									</div>
								</div>

								<div>
									<label className="mb-2 block text-sm font-medium text-[#294e73]">Password</label>
									<div className="relative">
										<Lock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#7ea0c2]" />
										<input
											type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
											placeholder="Enter your password"
											className="w-full rounded-xl border border-[#d0e0f3] bg-[#fbfdff] py-3 pl-10 pr-3 text-sm text-[#21496f] outline-none transition focus:border-[#6ea7de] focus:ring-4 focus:ring-[#d9ebff]"
										/>
									</div>
								</div>

								<div className="flex items-center justify-between text-sm">
									<label className="inline-flex items-center gap-2 text-[#57789a]">
										<input type="checkbox" className="h-4 w-4 rounded border-[#a9c5e5] text-[#3c84cd] focus:ring-[#d4e8ff]" />
										Remember this device
									</label>
									<button type="button" className="font-medium text-[#356ea7] hover:text-[#254f79]">
										Forgot password?
									</button>
								</div>

								<button
									type="button"
                                    onClick={() => validateLogin(email,password)}
									className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f7ac2] py-3 text-sm font-semibold text-white transition hover:bg-[#2668a7] active:scale-[0.99]"
								>
									Enter Admin Panel
									<ArrowRight size={17} />
								</button>
							</form>

							<p className="mt-6 text-center text-sm text-[#5e81a4]">
								Go back to user area?{" "}
								<Link to="/login" className="font-semibold text-[#2f6ca6] hover:text-[#204b73]">
									User Login
								</Link>
							</p>
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}

export default AdminLogin;
