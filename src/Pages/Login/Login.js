import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Mail, Lock, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    alert("Login successful (demo)");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <Helmet>
        <title>Login | AutoMan</title>
        <meta name="description" content="Login to your AutoMan account" />
      </Helmet>

      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>
        <p className="text-gray-500 text-center mb-6">
          Login to continue managing your services
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="flex items-center border rounded px-3 py-2 mt-1">
              <Mail className="text-gray-400 mr-2" size={18} />
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center border rounded px-3 py-2 mt-1">
              <Lock className="text-gray-400 mr-2" size={18} />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition"
          >
            <LogIn size={18} /> Login
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-emerald-600 font-medium">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}




// import React from "react";
// import {
//   useSignInWithEmailAndPassword,
//   useSignInWithGoogle,
// } from "react-firebase-hooks/auth";
// import { useForm } from "react-hook-form";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import auth from "../../firebase.init";
// // import axios from "axios";
// import lock from '../../Images/Login/lock.jpg';
// import Loading from "../Share/Loading";

// const Login = () => {
//   const [signInWithGoogle, gUser, gLoading, gError] = useSignInWithGoogle(auth);
//   const {
//     register,
//     formState: { errors },
//     handleSubmit,
//   } = useForm();
//   const [signInWithEmailAndPassword, user, loading, error] =
//     useSignInWithEmailAndPassword(auth);

//   let signInError;
//   const navigate = useNavigate();
//   const location = useLocation();

//   let from = location.state?.from?.pathname || "/";

//   if (user || gUser) {
//     navigate(from, { replace: true });
//   }

//   if (loading || gLoading) {
//     return <Loading></Loading>;
//   }

//   if (error || gError) {
//     signInError = (
//       <p className="text-red-500 bg-white mb-2 rounded-lg p-1 pl-2">
//         <small>{error?.message || gError?.message}</small>
//       </p>
//     );
//   }
//   const onSubmit = async (data) => {
//     const email = data.email;
//     await signInWithEmailAndPassword(data.email, data.password);
//   };

//   return (
//     <div
//       style={{
//         backgroundImage: `url("https://cdn.wallpapersafari.com/31/82/cyBn5z.jpg")`,
//         backgroundPosition: 'center',
//         backgroundSize: 'cover',
//         backgroundRepeat: 'no-repeat',
//         width: '100%',
//         height: '100vp',
//       }}
//       className="flex justify-center pb-10 bg-slate-700"
//     >
//       <div className="mt-20  ">
//         <div
//           style={{
//             backgroundImage: `url(${lock})`,
//             backgroundPosition: 'center',
//             backgroundSize: 'cover',
//             backgroundRepeat: 'no-repeat',
//             width: '100%',
//             boxShadow: '2px ',
//             zIndex: '2',
//           }}
//           className="card w-72 shadow-2xl bg-violet-50"
//         >
//           <div className="card-body text-white">
//             <div className="flex justify-center ">
//               <img
//                 className="w-16 h-16 "
//                 src="https://cdn.pixabay.com/animation/2022/12/20/03/45/03-45-09-865_512.gif"
//                 alt=""
//               />
//             </div>
//             <h2 className="text-center text-3xl font-bold mt-2">Login</h2>
//             <form onSubmit={handleSubmit(onSubmit)}>
//               <div className="form-control w-full text-black ">
//                 <label className="label">
//                   <span className="label-text text-white">Email</span>
//                 </label>
//                 <input
//                   style={{ width: '350px' }}
//                   type="email"
//                   placeholder="Your Email"
//                   className="input input-bordered bg-white  w-80 "
//                   {...register('email', {
//                     required: {
//                       value: true,
//                       message: 'Email is Required',
//                     },
//                     pattern: {
//                       value: /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/,
//                       message: 'Provide a valid Email',
//                     },
//                   })}
//                 />
//                 <label className="label">
//                   {errors.email?.type === 'required' && (
//                     <span className="label-text-alt text-red-500">
//                       {errors.email.message}
//                     </span>
//                   )}
//                   {errors.email?.type === 'pattern' && (
//                     <span className="label-text-alt text-red-500">
//                       {errors.email.message}
//                     </span>
//                   )}
//                 </label>
//               </div>
//               <div className="form-control w-full ">
//                 <label className="label">
//                   <span className="label-text text-white">Password</span>
//                 </label>
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   className="input input-bordered text-black font-bold bg-white w-full "
//                   {...register('password', {
//                     required: {
//                       value: true,
//                       message: 'Password is Required',
//                     },
//                     minLength: {
//                       value: 6,
//                       message: 'Must be 6 characters or longer',
//                     },
//                   })}
//                 />
//                 <label className="label">
//                   {errors.password?.type === 'required' && (
//                     <span className="label-text-alt text-red-500">
//                       {errors.password.message}
//                     </span>
//                   )}
//                   {errors.password?.type === 'minLength' && (
//                     <span className="label-text-alt text-red-500">
//                       {errors.password.message}
//                     </span>
//                   )}
//                 </label>
//               </div>

//               {signInError}
//               <input
//                 className="btn btn-primary w-full text-white"
//                 type="submit"
//                 value="Login"
//               />
//             </form>
//             <p></p>
//             <div className="divider">OR</div>

//             <Link
//               to="/createAccount"
//               className="btn btn-outline  font-extrabold bg-indigo-400 hover:bg-indigo-800"
//             >
//               Create New Account
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
