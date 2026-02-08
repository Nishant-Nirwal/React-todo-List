import { useState } from "react";

function Auth({ setUser }) {
    const [isSignup, setIsSignup] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isSignup) {
            localStorage.setItem("authUser", JSON.stringify({ email, password }));
            alert("Signup successful! Please login.");
            setIsSignup(false);
        } else {
            const savedUser = JSON.parse(localStorage.getItem("authUser"));
            if (
                savedUser &&
                savedUser.email === email &&
                savedUser.password === password
            ) {
                localStorage.setItem("user", JSON.stringify({ email }));
                setUser({ email });
            } else {
                alert("Invalid credentials");
            }
        }
    };

    return (
        <div className="auth">
            <h2>{isSignup ? "Sign Up" : "Login"}</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button>{isSignup ? "Create Account" : "Login"}</button>
            </form>

            <p onClick={() => setIsSignup(!isSignup)}>
                {isSignup ? "Already have an account? Login" : "No account? Sign up"}
            </p>
        </div>
    );
}

export default Auth;
