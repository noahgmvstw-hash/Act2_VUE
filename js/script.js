const app = Vue.createApp({
    data() {
        return {
            titulo: "Eric Noé García Méndez",
            subtitulo: "Inventario de Productos",
            nombre: "Act 2 Vue",
            mensaje: "Sistema de control básico",

            productos: [
                { nombre: "Arroz", cantidad: 10, precio: 20 },
                { nombre: "Frijol", cantidad: 5, precio: 25 }
            ],

            nuevoNombre: "",
            nuevaCantidad: "",
            nuevoPrecio: ""
        }
    },

    methods: {
        agregarProducto() {
            if (this.nuevoNombre && this.nuevaCantidad > 0 && this.nuevoPrecio > 0) {
                this.productos.push({
                    nombre: this.nuevoNombre,
                    cantidad: this.nuevaCantidad,
                    precio: this.nuevoPrecio
                });

                // Limpiar inputs
                this.nuevoNombre = "";
                this.nuevaCantidad = "";
                this.nuevoPrecio = "";
            }
        }
    },

    computed: {
        totalProductos() {
            return this.productos.reduce((total, p) => total + p.cantidad, 0);
        },
        subtotal() {
            return this.productos.reduce((total, p) => total + (p.precio * p.cantidad), 0);
        },
        iva() {
            return (this.subtotal * 0.16).toFixed(2);
        },
        total() {
            return (this.subtotal + parseFloat(this.iva)).toFixed(2);
        }
    }
});

app.mount("#app");
