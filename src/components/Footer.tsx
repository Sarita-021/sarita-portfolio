/** @format */

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
	return (
		<footer className="footer container">
			<div className="footer-top">
				<a className="brand" href="/">
					sarita<span>.</span>
				</a>
				<p>Building with curiosity. Engineering with intent.</p>
				<div className="social-links">
					<a
						href="https://github.com/Sarita-021"
						target="_blank"
						rel="noreferrer"
						aria-label="GitHub"
					>
						<Github size={17} />
					</a>
					<a
						href="https://www.linkedin.com/in/sarita021/"
						target="_blank"
						rel="noreferrer"
						aria-label="LinkedIn"
					>
						<Linkedin size={17} />
					</a>
					<a
						href="https://mail.google.com/mail/?view=cm&to=pansaritawar@gmail.com"
						target="_blank"
						rel="noreferrer"
						aria-label="Email pansaritawar@gmail.com"
						title="Email pansaritawar@gmail.com"
					>
						<Mail size={17} />
					</a>
				</div>
			</div>
			<div className="footer-bottom">
				<span>
					© {new Date().getFullYear()} Sarita. All rights reserved.
				</span>
				<a href="#top">
					Back to top <ArrowUpRight size={13} />
				</a>
			</div>
		</footer>
	);
}
