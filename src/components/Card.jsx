import React from "react";
const Card = (props) => {
	return (
		<div className="productcard"
			style={{
				maxWidth: 200,
				border: "1px solid #ddd",
				borderRadius: 8,
				boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
				overflow: "hidden",
				background: "#fff",
				margin: "32px",
				gap: 10
				
			}}
		>
			<img
				src={props.img}
				alt="The Products"
				style={{ width: "100%", height: "200px", objectFit: "cover" }}
			/>
			<div style={{ padding: "1.5rem" }}>
				<h1 style={{ fontSize: "1rem", margin: "0 0 0.5rem 0" }}>
					{props.title}
				</h1>
				<p style={{ margin: "0.5rem 0", color: "#555" }}>
					<strong>Product:</strong> {props.product}
				</p>
				<p style={{ margin: "0.5rem 0", color: "#555" }}>
					<strong>Price:</strong> {props.price}
				</p>
				<div className="Shop Now"
				style={{
					background: "#fff",
				}

				}
				><button><center>Shop Now</center></button></div>
				
			</div>
		</div>
	);
};

export default Card;
