# Enlaces de muestra PasaCasa

La demo pública (`demo.html`) no lleva marca de agua ni caducidad.
Las muestras para inmobiliarias se envían con `muestra.html`, que envuelve
la demo con marca de agua diagonal y bloqueo a los 7 días.

## Generar un enlace (caducidad = envío + 7 días)

```text
https://franciscojoseortegaarjona-png.github.io/pasacasa/muestra.html?caduca=2027-01-05T23:59:59%2B01:00&agencia=Nombre%20Agencia&estancia=Sal%C3%B3n
```

- `caduca`: fecha y hora ISO con zona (`+01:00` en invierno, `+02:00` en verano), codificada (`%2B` por el `+`).
- `agencia` y `estancia`: opcionales; salen en la marca de agua.
- Sin `caduca` válida el enlace se muestra caducado: un enlace mal generado no queda abierto.

## Honestidad técnica

En GitHub Pages esto es disuasorio, no seguridad real: quien sepa puede ver
el código o quitar la fecha de la URL. La caducidad real de una muestra de
cliente exige borrar su archivo del repo a los 7 días o un servidor.
