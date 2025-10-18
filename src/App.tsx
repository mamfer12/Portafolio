import React, { useState } from 'react';
import {
  ThemeProvider,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  TextField,
  Card,
  CardContent
} from '@mui/material';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#000000' },
    secondary: { main: '#f50057' },
    background: { default: '#ffffff' }
  },
  typography: { fontFamily: 'Poppins, sans-serif' }
});

const App: React.FC = () => {
  const [page, setPage] = useState<'inicio' | 'tareas'>('inicio');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* NAVBAR */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            MZ
          </Typography>
          <Box>
            {[
              { label: 'Inicio', value: 'inicio' },
              { label: 'Tareas', value: 'tareas' },
            ].map((item) => (
              <Button
                key={item.value}
                sx={{ color: '#000', textTransform: 'capitalize' }}
                onClick={() => setPage(item.value as 'inicio' | 'tareas')}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      {/* CONTENIDO PRINCIPAL */}
      {page === 'inicio' ? (
        <>
          {/* HERO SECTION */}
          <Box
            sx={{
              textAlign: 'center',
              py: 12,
              backgroundImage: 'url(./hero.jpeg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: '#fff'
            }}
          >
            <Grid
              container
              justifyContent="center"
              alignItems="center"
              sx={{
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: 2,
                py: 3
              }}
            >
              <Grid item xs={12} md={6}>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                  Mamfer Geraldina Zamora Mejía
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                  Estudiante de 10mo semestre de Ingeniería en Sistemas
                </Typography>
                <Typography variant="subtitle1">
                  Desarrolladora Junior | Apasionada por la tecnología, el diseño y la innovación.
                </Typography>
              </Grid>
            </Grid>
          </Box>

          {/* ABOUT SECTION */}
          <Box sx={{ py: 10, textAlign: 'center', px: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
              Sobre mí
            </Typography>
            <Typography variant="body1" sx={{ maxWidth: '700px', margin: '0 auto' }}>
              Soy una estudiante de Ingeniería en Sistemas que disfruta crear soluciones digitales que combinan
              diseño y funcionalidad. Me gusta aprender nuevas tecnologías, especialmente aquellas relacionadas con
              el desarrollo web, la seguridad informática y la mejora continua de la experiencia del usuario.
            </Typography>
          </Box>

          {/* PORTFOLIO SECTION */}
          <Box sx={{ py: 10, px: 3 }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 'bold', textAlign: 'center', mb: 5 }}
            >
              Proyectos
            </Typography>
            <Grid container spacing={4}>
              {[1].map((project) => (
                <Grid item xs={12} md={4} key={project}>
                  <Card sx={{ boxShadow: 3 }}>
                    <CardContent>
                      <Typography variant="h6"> Proyecto 1  – Unit Test en JavaScript {project}</Typography>
                      <Typography variant="body2">
                       Realicé un unit test en JavaScript sobre el cálculo de ingresos de estados, 
                porcentajes de deudas y meses continuos en un perfil de estudiante, empleado, 
                independiente y retirado. Este proyecto permitió validar correctamente las fórmulas 
                de cálculo y mejorar la fiabilidad del código mediante pruebas automatizadas.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
              <Grid container spacing={4}>
              {[2].map((project) => (
                <Grid item xs={12} md={4} key={project}>
                  <Card sx={{ boxShadow: 3 }}>
                    <CardContent>
                      <Typography variant="h6"> Proyecto 2 – Calculadora Unit Test en C# {project}</Typography>
                      <Typography variant="body2">
                       Realicé una calculadora Unit Test que consiste en una aplicación de consola en C# 
                utilizando .NET Framework 4.7.2 o superior, que simula el funcionamiento de una 
                calculadora básica. Permite realizar operaciones aritméticas y controla adecuadamente 
                los errores que puedan surgir durante la ejecución.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Grid container spacing={4}>
              {[3].map((project) => (
                <Grid item xs={12} md={4} key={project}>
                  <Card sx={{ boxShadow: 3 }}>
                    <CardContent>
                      <Typography variant="h6"> Proyecto 3 – Clases de Equivalencia y Valores en Frontera {project}</Typography>
                      <Typography variant="body2">
                     Elaboré clases de equivalencia y análisis de valores en frontera como parte del 
                proceso de pruebas de software, aplicando técnicas de caja negra para identificar 
                casos de prueba óptimos y mejorar la cobertura de validaciones.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
          

          {/* CONTACT SECTION */}
          <Box sx={{ py: 10, textAlign: 'center' }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
              Contacto
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                mt: 3
              }}
            >
              <TextField label="Nombre" variant="outlined" sx={{ width: '300px' }} />
              <TextField label="Correo" variant="outlined" sx={{ width: '300px' }} />
              <TextField
                label="Mensaje"
                multiline
                rows={4}
                variant="outlined"
                sx={{ width: '300px' }}
              />
              <Button variant="contained" color="primary">
                Enviar
              </Button>
            </Box>
          </Box>
        </>
      ) : (
        // SECCIÓN DE TAREAS
        <Box sx={{ py: 10, px: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 'bold', textAlign: 'center', mb: 5 }}
          >
            Tareas y Contenido Académico
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: '800px', margin: '0 auto', textAlign: 'justify', mb: 4 }}
          >
            En este apartado se comparten ejemplos y explicaciones de temas relevantes del curso de Ingeniería
            en Sistemas, enfocados en seguridad y pruebas de software.
          </Typography>

          <Box sx={{ mb: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
              🔒 OWASP Top 10
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'justify' }}>
              OWASP Top 10 es una guía de las diez vulnerabilidades más críticas en aplicaciones web.
              Algunas de las más importantes incluyen:
              <br /><br />
              <strong>1. Inyección:</strong> ocurre cuando se envían comandos maliciosos a través de una
              entrada de usuario no validada. Ejemplo: inyección SQL.<br />
              <strong>2. Autenticación rota:</strong> permite a los atacantes acceder a cuentas de otros
              usuarios si las sesiones o contraseñas no se manejan correctamente.<br />
              <strong>3. Exposición de datos sensibles:</strong> se da cuando la información como contraseñas
              o datos personales no se protegen mediante cifrado.<br />
              <br />
              Estas prácticas ayudan a concientizar a los desarrolladores sobre la importancia de la seguridad
              desde la fase de desarrollo.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
              🧪 Pruebas con Chai
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'justify' }}>
              Chai es una librería de aserciones usada con frameworks de prueba como Mocha para verificar que
              el código funciona correctamente. Permite escribir pruebas legibles y expresivas como:
              <br /><br />
              <code>
                expect(resultado).to.equal(10);
              </code>
              <br /><br />
              Esto asegura que el valor devuelto sea el esperado. Las pruebas unitarias con Chai ayudan a
              mantener la calidad del software y detectar errores tempranamente en el proceso de desarrollo.
            </Typography>
          </Box>
        </Box>
      )}

      {/* FOOTER */}
      <Box sx={{ py: 3, textAlign: 'center', backgroundColor: '#000', color: '#fff' }}>
        <Typography variant="body2">
          © 2025 Mamfer Geraldina Zamora Mejía. Todos los derechos reservados.
        </Typography>
      </Box>
    </ThemeProvider>
  );
};

export default App;
