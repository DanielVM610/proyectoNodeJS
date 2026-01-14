
import { Viaje } from "../models/Viaje.js"
import { Testimonial } from "../models/Testimoniales.js"

const paginaInicio = async(req, res) => { // req - lo que enviamos : res - lo que express responde
    
    // Consultar 3 viajes del modelo viaje

    const promiseDB = [];

    promiseDB.push(Viaje.findAll({ limit: 3}));
    promiseDB.push(Testimonial.findAll({ limit: 3}));

    try {

        const resultado = await Promise.all( promiseDB );

        res.render('inicio', {
            pagina: 'Inicio',
            clase: 'home',
            viajes: resultado[0],
            testimoniales: resultado[1]
    });
        
    } catch (error) {
        console.log();
    }

}

const paginaNosotros = (req, res) => { // req - lo que enviamos : res - lo que express responde
    
    res.render('nosotros', {
        pagina: 'Nosotros'
    })
}

const paginaViajes = async (req, res) => { // req - lo que enviamos : res - lo que express responde
    //consultar BD 
    const viajes = await Viaje.findAll();
    console.log(viajes);
    res.render('viajes', {
        pagina: 'Proximos Viajes',
        viajes,
    });
}

const paginaTestimonios =  async(req, res) => { // req - lo que enviamos : res - lo que express responde
        
    try {

        const testimoniales = await Testimonial.findAll();

        res.render('testimoniales', {
        pagina: 'Testimoniales',
        testimoniales
        });
        
    } catch (error) {
        console.log(error);
    }
}

// muestra un viaje por slug
const paginaDetalleViaje = async (request, response) => {
    const { slug } = request.params;
 
    try {
        const viaje = await Viaje.findOne({ where: { slug } });
 
        response.render('viaje', {
            pagina: 'Información Viaje',
            viaje
        });
    } catch (error) {
        console.log(error);
    }
};

export {
    paginaInicio,
    paginaNosotros,
    paginaTestimonios,
    paginaViajes,
    paginaDetalleViaje
}