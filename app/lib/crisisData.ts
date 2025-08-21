import { CrisisStep } from './types';

export const crisisSteps: CrisisStep[] =[
            {
                time: "8:30 AM",
                title: "Preocupación inicial por ausencia",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Arlette", message: "¿Alguien sabe dónde están Caro y Misa? No llegaron al estatus", sent: false },
                        { sender: "Mariana", message: "Carola tampoco responde... esto es raro", sent: false },
                        { sender: "Mariana", message: "Tenemos las entregas de Finnosummit y el Webinar de Business Republic hoy", sent: false },
                        { sender: "Ricardo", message: "Ya les marqué a los tres, nadie contesta", sent: true }
                    ]
                }
            },
            {
                time: "8:40 AM",
                title: "Asignación de moderación de panel",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Mariana", message: "¿Quién va a moderar el Zoom para Xepelin? Era Carola", sent: false },
                        { sender: "Arlette", message: "Moisés, ¿puedes hacerlo tú?", sent: false },
                        { sender: "Moisés", message: "Claro, pero no he practicado...", sent: true },
                        { sender: "Mariana", message: "No le digas nada a Xepelin, solo avisa del cambio de moderador", sent: false }
                    ]
                }
            },
            {
                time: "8:50 AM",
                title: "Preparación para el webinar",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Moisés", message: "En serio no he practicado nada, estoy nervioso", sent: true },
                        { sender: "Mariana", message: "Tienes el guión y todo el material, la sala se abre en 10 minutos", sent: false },
                        { sender: "Mariana", message: "Confío en ti, lo vas a hacer perfecto", sent: false },
                        { sender: "Moisés", message: "Ok, vamos a esto 💪", sent: true }
                    ]
                }
            },
            {
                time: "9:30 AM",
                title: "Éxito del webinar y búsqueda de desaparecidos",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Mariana V.", message: "¡Todo salió perfecto! Aunque fue apenas... 😅", sent: false },
                        { sender: "Mariana V.", message: "Parece que no hicieron falta los desaparecidos", sent: false },
                        { sender: "Ricardo", message: "Carola está en Querétaro pero no responde desde ayer", sent: true },
                        { sender: "Arlette", message: "¿Alguien tiene el contacto de la pareja de Misa?", sent: false }
                    ]
                }
            },
            {
                time: "10:10 AM",
                title: "Aviso de la administración del edificio",
                type: "email",
                content: {
                    from: "Eva@circulodeideas.com",
                    to: "Lista de distribución",
                    subject: "Visitas de personas indeseables",
                    body: "Buenos días,\n\nLes informamos que han llegado personas insistentes preguntando por 'Jamiltokers'. Se han mostrado agresivos con el personal de seguridad.\n\nSi alguien conoce a estas personas o sabe de qué se trata, favor de contactar a Melina inmediatamente.\n\nGracias,\nAdministración Zamora 33"
                }
            },
            {
                time: "10:20 AM",
                title: "Paquete sospechoso y amenazas directas",
                type: "mixed",
                content: {
                    package: "📦 PAQUETE SOSPECHOSO entregado a Gabo y Poncho - Sin remitente identificado",
                    threats: [
                        { 
                            recipient: "Carlos", 
                            message: "Tenemos invitados especiales para ustedes. Esperamos que no quieran que sufran las consecuencias.",
                            number: "+52 55 XXXX-XXXX"
                        },
                        { 
                            recipient: "Marianita", 
                            message: "Sabemos que estás 'checaca' aunque trabajes desde casa. Ya sabes qué hacer.",
                            number: "+52 55 YYYY-YYYY"
                        }
                    ]
                }
            },
            {
                time: "10:25 AM",
                title: "Escalamiento de la situación",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Gabo", message: "¡¡¡URGENTE!!! Llegó un paquete raro sin remitente", sent: true },
                        { sender: "Carlos", message: "A mí me llegó un mensaje amenazante", sent: true },
                        { sender: "Mariana", message: "A mí también... esto ya no es coincidencia", sent: false },
                        { sender: "Ricardo", message: "¿Alguien más recibió algo extraño?", sent: true }
                    ]
                }
            },
            {
                time: "10:30 AM",
                title: "Indicaciones de seguridad urgentes",
                type: "whatsapp",
                content: {
                    messages: [
                        { sender: "Coordinador Planta", message: "¡¡¡ATENCIÓN TODOS!!!", sent: false },
                        { sender: "Coordinador Planta", message: "Confirmamos paquete sospechoso en las instalaciones", sent: false },
                        { sender: "Coordinador Planta", message: "NO LO TOQUEN!!", sent: false },
                        { sender: "Coordinador Planta", message: "NO contesten los mensajes!!!", sent: false },
                        { sender: "Coordinador Planta", message: "Esperamos instrucciones de seguridad", sent: false }
                    ]
                }
            },
            {
                time: "10:55 AM",
                title: "Explosión y difusión en medios",
                type: "explosion",
                content: {
                    explosion: "💥 El paquete explota. El humo es insoportable. Pero no hay heridos.",
                    tweets: [
                        {
                            user: "Pablinho",
                            handle: "@Pablinho",
                            message: "🚨 EXPLOSIÓN en edificio Zamora 33. Evacuación masiva en curso. Humo visible desde varias cuadras. #AlertaCDMX"
                        },
                        {
                            user: "Pamela Cerdeira",
                            handle: "@PamCerdeira",
                            message: "ÚLTIMA HORA: Explosión de bomba en zona empresarial. Fuentes confirman presencia de delegado de alto nivel en el área. Investigación en curso."
                        }
                    ],
                    whatsapp: [
                        { sender: "Rodrigo", message: "Mira lo que están repartiendo en la entrada", sent: true },
                        { sender: "Rodrigo", message: "📄 ULTIMO AVISO - A todos los inquilinos de Zamora33", sent: true },
                        { sender: "Rodrigo", message: "Tienen 24 horas para evacuar o enfrentar las consecuencias", sent: true }
                    ],
                    threat: {
                        recipient: "Moi",
                        message: "Sabemos de tu novio que trabaja en el reclusorio. Sería una lástima que algo le pasara por tu culpa.",
                        number: "+52 55 ZZZZ-ZZZZ"
                    }
                }
            },
            {
                time: "Inmediatamente",
                title: "¿Qué hacer?",
                type: "instructions",
                content: {
                    title: "ACCIONES INMEDIATAS REQUERIDAS",
                    instructions: [
                        "🏃‍♂️ Reunirse de inmediato - Todo el equipo debe congregarse en lugar seguro",
                        "📞 Acciones clave a tomar - Contactar autoridades y activar protocolos de emergencia",
                        "📋 Pasos a seguir sobre las acciones - Implementar plan de crisis y comunicación"
                    ],
                    urgency: "MÁXIMA PRIORIDAD - La seguridad del equipo está en riesgo inmediato"
                }
            }
        ];

export const INITIAL_TIME = 600; // 10 minutos en segundos
export const WARNING_TIME = 120; // 2 minutos en segundos
