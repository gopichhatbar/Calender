import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

export default function ClinetRegister() {
    const navigate = useNavigate();

    const validationSchema = Yup.object({
        username: Yup.string().min(3, "Name must be at least 3 characters").required("Required field"),
        email: Yup.string().email("Invalid email format")
            .required("Required field"),
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Required field"),
        confirmpassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "Passwords must match")
            .required("Required field"),
    });

    const formik = useFormik({
        initialValues: { username: "", email: "", password: "", confirmpassword: "" },
        validationSchema,
        onSubmit: async (values) => {
            try {
                const response = await fetch("http://localhost:5000/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                });

                const data = await response.json();
                console.log(data);
                alert(data.message);

                if (response.ok) {
                    navigate("/login");
                }
            } catch (error) {
                console.error("Registration Error:", error.message);
                alert("Something went wrong. Try again!");
            }
        },
    });

    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <div className="bg-pink-200 border-2 border-cyan-700 rounded-xl w-auto sm:w-[470px] p-8 shadow-2xl shadow-black/50">
                <div className="text-center text-3xl text-cyan-600 font-bold">
                    <h1>Register</h1>
                </div>

                <form className="pt-5" onSubmit={formik.handleSubmit}>
                    <div>
                        <input
                            type="text"
                            className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                            name="username"
                            onChange={formik.handleChange}
                            value={formik.values.username}
                        />
                        <div className="pt-2 text-lg text-cyan-700 font-medium text-start">
                            <label>Your Name</label>
                        </div>
                        <div className="text-red-700">{formik.errors.username}</div>
                    </div>

                    <div className="pt-5">
                        <input
                            type="text"
                            className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                            name="email"
                            onChange={formik.handleChange}
                            value={formik.values.email}
                        />
                        <div className="pt-2 text-lg text-cyan-700 font-medium text-start">
                            <label>Your Email</label>
                        </div>
                        <div className="text-red-700">{formik.errors.email}</div>
                    </div>

                    <div className="pt-5">
                        <input
                            type="password"
                            className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                            name="password"
                            onChange={formik.handleChange}
                            value={formik.values.password}
                        />
                        <div className="pt-2 text-lg text-cyan-700 font-medium text-start">
                            <label>Your Password</label>
                        </div>
                        <div className="text-red-700">{formik.errors.password}</div>
                    </div>

                    <div className="pt-5">
                        <input
                            type="password"
                            className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                            name="confirmpassword"
                            onChange={formik.handleChange}
                            value={formik.values.confirmpassword}
                        />
                        <div className="pt-2 text-lg text-cyan-700 font-medium text-start">
                            <label>Confirm Password</label>
                        </div>
                        <div className="text-red-700">{formik.errors.confirmpassword}</div>
                    </div>

                    <div className="text-center pt-4 sm:mt-2">
                        <button className="text-cyan-700 px-7 rounded-lg py-2 bg-sky-300" type="submit">
                            Register
                        </button>
                    </div>

                    <div className="pt-5 text-cyan-700">
                        <span>
                            Already have an account? <Link to="/login" className="text-cyan-700 font-medium">Login</Link>
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
}
