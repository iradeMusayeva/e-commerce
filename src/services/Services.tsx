import './services.scss'
import servicesData from '../assets/data/servicesData'
const Services = () => {
    return (
        <section className='servicesSection'>
            {servicesData.map((item, index) => (
                <div className='box' key={index} style={{ backgroundColor: `${item.bg}` }}>
                    <span ><i className={item.icon}></i></span>
                    <div>
                        <h3 >{item.title}</h3>
                        <p>{item.subtitle}</p>
                    </div>
                </div>
            ))}
        </section>
    )
}

export default Services