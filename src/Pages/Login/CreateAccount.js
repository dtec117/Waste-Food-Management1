// src/Pages/Auth/CreateAccount.jsx
import React, { useEffect } from "react";
import {
  useCreateUserWithEmailAndPassword,
  useUpdateProfile,
  useSignInWithGoogle,
} from "react-firebase-hooks/auth";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import auth from "../../firebase.init";
import Footer from "../Share/Footer";

const CreateAccount = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [signInWithGoogle, gUser, gLoading, gError] =
    useSignInWithGoogle(auth);
  const [createUserWithEmailAndPassword, user, loading, error] =
    useCreateUserWithEmailAndPassword(auth);
  const [updateProfile, updating, updateError] =
    useUpdateProfile(auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (user || gUser) navigate(from, { replace: true });
  }, [user, gUser, navigate, from]);

  const createDBUser = async (data) => {
    const userData = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      location: data.location,
      role: data.role,
      status: "Active",
      img: "",
    };

    try {
      await fetch(`http://localhost:5000/create-user/${data.email}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
    } catch {
      toast.error("Failed to save user");
    }
  };

  const onSubmit = async (data) => {
    try {
      await createUserWithEmailAndPassword(data.email, data.password);
      await updateProfile({ displayName: data.name });
      await createDBUser(data);
      toast.success("Account created successfully");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <div className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border">
          {/* Header */}
          <div className="border-b px-8 py-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              Create your account
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Join the Waste Food Management platform
            </p>
          </div>

          {/* Body */}
          <div className="px-8 py-6">
            {(loading || updating || gLoading) && (
              <p className="text-sm text-green-600 mb-3">Processing...</p>
            )}

            {(error || updateError || gError) && (
              <p className="text-sm text-red-500 mb-3">
                {error?.message ||
                  updateError?.message ||
                  gError?.message}
              </p>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >
              {/* Section: Basic Info */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase">
                  Basic Information
                </h4>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="label-text">Full Name</label>
                    <input
                      className="input input-bordered w-full"
                      placeholder="Your name"
                      {...register("name", { required: true })}
                    />
                  </div>

                  <div>
                    <label className="label-text">Email</label>
                    <input
                      className="input input-bordered w-full"
                      placeholder="email@example.com"
                      {...register("email", { required: true })}
                    />
                  </div>
                </div>
              </div>

              {/* Section: Security */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase">
                  Security
                </h4>

                <div>
                  <label className="label-text">Password</label>
                  <input
                    type="password"
                    className="input input-bordered w-full"
                    placeholder="Minimum 6 characters"
                    {...register("password", {
                      required: true,
                      minLength: 6,
                    })}
                  />
                </div>
              </div>

              {/* Section: Profile Details */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase">
                  Profile Details
                </h4>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="label-text">Phone</label>
                    <input
                      className="input input-bordered w-full"
                      placeholder="01XXXXXXXXX"
                      {...register("phone", { required: true })}
                    />
                  </div>

                  <div>
                    <label className="label-text">Location</label>
                    <input
                      className="input input-bordered w-full"
                      placeholder="City"
                      {...register("location", { required: true })}
                    />
                  </div>

                  <div>
                    <label className="label-text">Role</label>
                    <select
                      className="select select-bordered w-full"
                      {...register("role", { required: true })}
                    >
                      <option value="Donor">Donor</option>
                      <option value="Volunteer">Volunteer</option>
                      <option value="Receiver">Receiver</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  disabled={loading || updating}
                  className="btn bg-green-600 hover:bg-green-700 text-white w-full"
                >
                  Create Account
                </button>
              </div>
            </form>

            <div className="divider my-6">OR</div>

            <button
              onClick={() => signInWithGoogle()}
              className="btn btn-outline w-full"
            >
              Continue with Google
            </button>

            <p className="text-center text-sm mt-4">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-green-600 font-medium"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CreateAccount;
