import { useState } from "react";
import { authClient } from "./lib/api/auth-client";
import "./App.css";

const { useSession } = authClient
function App() {
	const { data: session, isPending, error } = useSession();
	const [isLogin, setIsLogin] = useState(true);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");
	const [loading, setLoading] = useState(false);

	const handleAuth = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		try {
			if (isLogin) {
				const { data, error } = await authClient.signIn.email({
					email,
					password,
				});
				if (error) {
					alert(error.message);
				}
			} else {
				const { data, error } = await authClient.signUp.email({
					email,
					password,
					name,
				});
				if (error) {
					alert(error.message);
				}
			}
		} catch (err) {
			console.error("Auth error:", err);
			alert("An error occurred during authentication.");
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = async () => {
		setLoading(true);
		try {
			await authClient.signOut();
		} catch (err) {
			console.error("Logout error:", err);
		} finally {
			setLoading(false);
		}
	};

	if (isPending) {
		return <div>Loading session...</div>;
	}

	return (
		<div className="App">
			<h1>Better Auth Demo</h1>

			{session ? (
				<div className="card">
					<h2>Welcome, {session.user.name}!</h2>
					<pre style={{ textAlign: "left", background: "#f4f4f4", padding: "10px", borderRadius: "4px", color: "#333" }}>
						{JSON.stringify(session, null, 2)}
					</pre>
					<button onClick={handleLogout} disabled={loading}>
						{loading ? "Signing out..." : "Sign Out"}
					</button>
				</div>
			) : (
				<div className="card">
					<h2>{isLogin ? "Login" : "Register"}</h2>
					<form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
						{!isLogin && (
							<input
								type="text"
								placeholder="Name"
								value={name}
								onChange={(e) => setName(e.target.value)}
								required
							/>
						)}
						<input
							type="email"
							placeholder="Email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
						<input
							type="password"
							placeholder="Password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
						<button type="submit" disabled={loading}>
							{loading ? "Processing..." : isLogin ? "Login" : "Register"}
						</button>
					</form>
					<p>
						{isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
						<button
							className="link-button"
							onClick={() => setIsLogin(!isLogin)}
							style={{ background: "none", border: "none", color: "#007bff", cursor: "pointer", textDecoration: "underline" }}
						>
							{isLogin ? "Register here" : "Login here"}
						</button>
					</p>
				</div>
			)}
		</div>
	);
}

export default App;
