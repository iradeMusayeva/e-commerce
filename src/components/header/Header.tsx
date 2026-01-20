import "./header.scss";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/eco-logo.png";
import userIcon from "../../assets/images/user-icon.png";
import { Container, Row } from "reactstrap";
import { FaHeart, FaShoppingBasket } from "react-icons/fa";
import { IoMenuOutline } from "react-icons/io5";
import { useRef } from "react";
const nav_links = [
    {
        path: "",
        display: "Home",
    },
    {
        path: "shop",
        display: "Shop",
    },
    {
        path: "cart",
        display: "Cart",
    },
];

const Header = () => {
    const menuRef = useRef(null);
    const headerRef = useRef(null);

    return (
        <header className="header" ref={headerRef}>
            <Container>
                <Row>
                    <div className="nav__wrapper">
                        <Link to={"/"}>
                            <div className="logo">
                                <img src={logo} alt="" />
                                <div>
                                    <h1>SILVERSTORE</h1>
                                </div>
                            </div>
                        </Link>
                        <div className="navigation" ref={menuRef}>
                            <ul className="menu">
                                {nav_links.map((item, index) => {
                                    return (
                                        <li className="nav__item" key={index}>
                                            <NavLink
                                                to={item.path}
                                                className={(navClass) =>
                                                    navClass.isActive ? "nav__active" : ""
                                                }
                                            >
                                                {item.display}
                                            </NavLink>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div className="nav__icons">
                            <div className="fav__icon">
                                <i> <FaHeart /></i>
                                <span className="badge">1</span>
                            </div>
                            <div className="cart__icon">
                                <i ><FaShoppingBasket /></i>
                                <span className="badge">0</span>
                            </div>
                            <span>
                                <img src={userIcon} alt="" />
                            </span>
                            <div className="mobile__menu">
                                <span >
                                    <i > <IoMenuOutline /></i>
                                </span>
                            </div>
                        </div>
                    </div>
                </Row>
            </Container>
        </header>
    );
};

export default Header;