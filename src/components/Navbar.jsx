
import React from "react";
import { FaSearch } from "react-icons/fa";

const Navbar = () => {
	function handleClick(){
		// console.log("Button clicked");
		// alert("Button clicked");
	}
	return (
		<div className="nav">
			<div>
				<img src="https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png" alt="" />
			</div>
			<div className="navv">
				<div className="nav-links">
				<ul>
					<li>
						<a href="">SAVE MORE ON APP</a>
					</li>
					<li>
						<a href="">BECOME A SELLER</a>
					</li>
					<li>
						<a href="">HELP & SUPPORT</a>
					</li>
					<li>
						<a href="">LOGIN</a>
					</li>
					<li>
						<a href="">SIGN UP</a>
					</li>
						{/* <li>
							<button onMouseOut={handleClick}>Click me</button>
						</li> */}
				</ul>
			</div>
			<div className="daraz"> 
				<input type="text" name="" id="" placeholder="Search in daraz" className="daraz1" />
                <FaSearch  className="search"/>
			</div>
			</div>
		</div>
	);
};

export default Navbar;
