'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Edit2, Trash2, Plus, ArrowUp, ArrowDown, Sparkles, Phone,
  ShieldCheck, X, Clock, Lock, LogOut, MapPin, Calendar, ExternalLink,
  Copy, Instagram, Facebook, Sprout, ChevronLeft, ChevronRight
} from 'lucide-react';
import PanelDomicilios from './PanelDomicilios';
import { preguntasDe } from '../lib/preguntas';
import { CATEGORIAS_BASE, categoriasDe, estaEnCategoria, slugCategoria } from '../lib/categorias';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60';

const DEFAULT_CONFIG = {
  businessName: 'Territorio Saludable',
  whatsappPhone: '573000559196',
  instagramUrl: 'https://instagram.com/territoriosaludable',
  facebookUrl: 'https://facebook.com/territoriosaludable',
  calendarEmbedUrl: 'https://calendar.google.com/calendar/embed?src=territoriosaludable%40gmail.com&ctz=America%2FBogota',
  hoursMonFri: 'Lunes a Viernes: 8:00 AM – 6:00 PM',
  hoursSat: 'Sábados: 8:00 AM – 5:00 PM',
  hoursSun: 'Domingos y festivos: no hay servicio',
  anuncio: 'Pastelería Artesanal 100% Sin Azúcar Refinada y Sin Gluten en Bucaramanga',
  etiquetaHero: 'Pastelería Saludable en Bucaramanga & Área Metropolitana',
  heroTitulo: 'El placer de lo dulce, *100% sin azúcar* y libre de gluten.',
  heroDescripcion: '',
  etiquetas: '0% Azúcar refinada, 100% Libres de gluten, Aptas para diabéticos, Tortas con 1 día de anticipación',
  pieDescripcion: 'Pastelería 100% libre de gluten y azúcar refinada en Bucaramanga. Postres, panes y tortas hechos con amor e ingredientes naturales.',
  zonasCobertura: 'Bucaramanga, Floridablanca, Piedecuesta, Girón',
  pagoNequi: '',
  pagoDavivienda: '',
  pagoDaviviendaTipo: 'Ahorros',
  pagoBancolombia: '',
  pagoBancolombiaTipo: 'Ahorros',
  pagoBreb: '',
  pagoTitular: '',
  pagoEfectivo: true,
  pagoOtros: '',
  recargoTortas: 3000,
  direccionTienda: 'Calle 59 # 30-91, barrio Conucos, Bucaramanga',
  datosPago: '💳 Nequi / Daviplata: 3000559196\n🏦 Bancolombia Ahorros: (pendiente cuenta real)'
};

const CATEGORIES = ['Tortas Saludables', 'Catalogo Detalles', 'Pan Saludable', 'Postres Saludables', 'Mercadito'];

const CATEGORY_IDS = {
  'Tortas Saludables': 'tortas',
  'Catalogo Detalles': 'detalles',
  'Pan Saludable': 'pan',
  'Postres Saludables': 'postres',
  'Mercadito': 'mercadito'
};

const DIETARY_TAGS = ['Todas', 'Keto', 'Sin Gluten', 'Sin Azúcar', 'Sin Lácteos', 'Entrega Hoy', 'Con Anticipación'];

// Ícono de WhatsApp (ellos atienden solo por mensajes, no llamadas)
const WhatsAppIcon = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

// Campos de texto de la página que se editan desde el panel
const CAMPOS_TEXTO = ['anuncio', 'etiquetaHero', 'heroTitulo', 'heroDescripcion', 'etiquetas', 'pieDescripcion', 'zonasCobertura', 'hoursMonFri', 'hoursSat', 'hoursSun', 'pagoNequi', 'pagoDavivienda', 'pagoDaviviendaTipo', 'pagoBancolombia', 'pagoBancolombiaTipo', 'pagoBreb', 'pagoTitular', 'pagoEfectivo', 'pagoOtros', 'direccionTienda'];

// Sección especial de la página: lo que se entrega hoy mismo (anticipación 0 días)
const CATEGORIA_INMEDIATA = { nombre: '¿Qué hay para ya?', id: 'inmediata', emoji: '⚡', especial: true, descripcion: '⚡ Estos productos se los podemos entregar hoy mismo, en aproximadamente 30 minutos. Presione "Pedir" para hacer su pedido por WhatsApp.' };
const diasAnticipacionProducto = (p) => (Number(p.diasAnticipacion) > 0 ? Number(p.diasAnticipacion) : (p.requiresNotice ? 1 : 0));

const listaComas = (t) => String(t || '').split(',').map(x => x.trim()).filter(Boolean);

// "texto *resaltado* texto" → el resaltado va en verde e itálica
const TituloResaltado = ({ texto }) => (
  <>{String(texto || '').split('*').map((parte, i) => i % 2 === 1
    ? <span key={i} className="text-[#2D5A27] italic">{parte}</span>
    : <span key={i}>{parte}</span>)}</>
);

// Texto con los datos de pago que envía el bot
function componerDatosPago(c) {
  const l = [];
  if (c.pagoNequi) l.push('💳 Nequi: ' + c.pagoNequi);
  if (c.pagoBancolombia) l.push(`🏦 Bancolombia ${c.pagoBancolombiaTipo || 'Ahorros'}: ${c.pagoBancolombia}`);
  if (c.pagoDavivienda) l.push(`🏦 Davivienda ${c.pagoDaviviendaTipo || 'Ahorros'}: ${c.pagoDavivienda}`);
  if (c.pagoBreb) l.push('🔑 Llave Bre-B: ' + c.pagoBreb);
  if (c.pagoTitular) l.push('👤 Titular: ' + c.pagoTitular);
  if (c.pagoOtros) l.push(c.pagoOtros);
  return l.join('\n');
}

// Producto con tarjeta personalizada (marcado en el panel o mencionado en la descripción)
const llevaTarjeta = (p) => (typeof p.tarjeta === 'boolean' ? p.tarjeta : /tarjeta/i.test(p.description || ''));

const INITIAL_ZONES = [
  { id: 'z1', name: 'Cabecera / Sotomayor / Prado', price: 0 },
  { id: 'z2', name: 'Centro / San Francisco', price: 0 },
  { id: 'z3', name: 'Floridablanca / Cañaveral', price: 0 },
  { id: 'z4', name: 'Girón / Piedecuesta', price: 0 }
];

const formatCOP = (n) => {
  if (typeof n !== 'number' || isNaN(n)) return '$ 0';
  return '$ ' + n.toLocaleString('es-CO');
};

const ensureSlash = (u) => !u ? '/torta-moka.png' : (u.startsWith('http') || u.startsWith('/') ? u : '/' + u);

const P = (id, name, catIdx, price, imageUrl, sizes = [], features = ['Sin Azúcar', 'Sin Gluten'], requiresNotice = false, description = '') => ({
  id, name, category: CATEGORIES[catIdx], price, imageUrl: ensureSlash(imageUrl), available: true, features, requiresNotice, description,
  sizes: sizes.map(([p, pr]) => ({ portions: p, price: pr, label: p + ' (' + formatCOP(pr) + ')' }))
});

const initialProducts = [
  P('torta-moka', 'Torta Moka', 0, 84000, '/torta-moka.png', [['5 porc',84000],['8 porc',123000],['12 porc',155000],['18 porc',217000]], ["Sin Azúcar","Sin Gluten","Keto"], true, "Esponjoso bizcocho de cacao y café orgánico, rellenado con crema suave de arequipe sin azúcar."),
  P('torta-pistacho', 'Torta Pistacho', 0, 94000, '/torta-pistacho.png', [['5 porc',94000],['8 porc',141000],['12 porc',197000],['18 porc',274000],['25 porc',353000]], ["Sin Azúcar","Sin Gluten","Keto"], true, "Masa fina a base de harina de almendras y pistachos naturales molidos con stevia pura."),
  P('torta-chocoarequipe', 'Torta Choco-Arequipe', 0, 60000, '/torta-chocoarequipe.png', [['3 porc',60000],['5 porc',84000],['8 porc',123000],['12 porc',155000]], ["Sin Azúcar","Sin Gluten"], true, "Capas suaves de chocolate amargo artesanal con el más cremoso arequipe fit."),
  P('luna-de-almendras', 'Luna de Almendras', 0, 73000, '/luna-de-almendras.png', [['5 porc',73000],['8 porc',108000],['12 porc',142000],['18 porc',189000],['25 porc',250000]], ["Sin Azúcar","Sin Gluten","Keto"], true, "Bizcocho liviano cubierto de láminas de almendra tostada y toque de vainilla natural."),
  P('torta-victoria', 'Torta Victoria', 0, 84000, '/torta-victoria.png', [['5 porc',84000],['8 porc',110000],['12 porc',141000],['18 porc',192000],['25 porc',248000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-de-vino', 'Torta de Vino', 0, 30000, '/torta-de-vino.jpeg', [['Personal',30000],['3 porc',51000],['5 porc',69000],['8 porc',101000],['12 porc',136000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-versalles', 'Torta Versalles', 0, 73000, '/torta-versalles.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('frutos-rojos-o-amarillos', 'Frutos Rojos o Amarillos', 0, 73000, '/torta-vasca-frutos-rojos-o-amarillos.jpeg', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('quebec', 'Quebec', 0, 73000, '/quebec.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('guanabana', 'Guanábana', 0, 73000, '/guanabana.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('mousse-cake', 'Mousse Cake', 0, 73000, '/mousse-cake.png', [['5 porc',73000],['8 porc',100000],['12 porc',120000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-de-yogurt', 'Torta de Yogurt', 0, 73000, '/torta-de-yogurt.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('capas-red-velvet', 'Capas Red Velvet', 0, 73000, '/capas-red-velvet.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('3-leches-vainilla', '3 Leches Vainilla', 0, 73000, '/3-leches-vainilla.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('3-leches-chocolate', '3 Leches Chocolate', 0, 73000, '/3-leches-chocolate.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('marquesa-de-brownie', 'Marquesa de Brownie', 0, 75000, '/marquesa-de-brownie.png', [['5 porc',75000],['8 porc',115000],['12 porc',146000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-zanahoria', 'Torta Zanahoria', 0, 73000, '/torta-zanahoria.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('sin-lacteos', 'Sin Lácteos', 0, 73000, '/sin-lacteos.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten","Sin Lácteos"], true),
  P('torta-volcan', 'Torta Volcán', 0, 73000, '/torta-volcan.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('3-sabores', '3 Sabores', 0, 73000, '/3-sabores.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-de-arequipe', 'Torta de Arequipe', 0, 82000, '/torta-de-arequipe.png', [['5 porc',82000],['8 porc',118000],['12 porc',148000],['18 porc',195000],['25 porc',255000]], ["Sin Azúcar","Sin Gluten"], true),
  P('torta-chocoluxe', 'Torta Chocoluxe', 0, 88000, '/torta-chocoluxe.png', [['5 porc',88000],['8 porc',128000],['12 porc',160000],['18 porc',220000]], ["Sin Azúcar","Sin Gluten"], true),
  P('mini-cake-personal', 'Mini Cake Personal', 0, 28000, '/mini-cake-personal.png', [['Personal',28000]], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  P('mini-marquesa-de-brownie', 'Mini Marquesa de Brownie', 0, 35000, '/mini-marquesa-de-brownie.png', [['Personal',35000]], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  P('maria-luisa', 'María Luisa', 0, 73000, '/maria-luisa.png', [['5 porc',73000],['8 porc',108000],['12 porc',145000],['18 porc',189000],['25 porc',249000]], ["Sin Azúcar","Sin Gluten"], true),
  P('matilda', 'Matilda', 0, 85000, '/matilda.jpeg', [['5 porc',85000],['8 porc',125000],['12 porc',158000],['18 porc',218000]], ["Sin Azúcar","Sin Gluten","Keto"], true),
  P('torta-vasca-frutos-rojos-o-amarillos', 'Torta Vasca Frutos Rojos o Amarillos', 0, 73000, '/torta-vasca-frutos-rojos-o-amarillos.jpeg', [['5 porc',73000],['8 porc',100000],['12 porc',120000]], ["Sin Azúcar","Sin Gluten","Keto"], true),
  P('tortas-vasca-pistacho', 'Tortas Vasca Pistacho', 0, 85000, '/tortas-vasca-pistacho.png', [['5 porc',85000],['8 porc',115000],['14 porc',140000]], ["Sin Azúcar","Sin Gluten","Keto"], true),
  P('torta-primavera', 'Torta Primavera', 0, 75000, '/torta-primavera.jpeg', [['5 porc',75000],['8 porc',110000],['12 porc',145000],['18 porc',195000]], ["Sin Azúcar","Sin Gluten"], true),
  
  P('copa-saludable', 'Copa Saludable', 1, 55000, '/copa-saludable.jpeg', [], ["Sin Azúcar","Sin Gluten"], false, "Nuestra Copa Red Velvet Saludable combina capas irresistibles de bizcocho suave y esponjoso, yogurt griego, arequipe y crema chantilly, todo presentado en una elegante copa de vidrio. 100% libre de azúcar y gluten. Incluye tarjeta con mensaje personalizado."),
  P('postre-ilusion', 'Postre Ilusión', 1, 19000, '/postre-ilusion.png', [], ["Sin Azúcar","Sin Gluten"], false, "Postre mug cake sin azúcar y sin gluten. Contiene torta, arequipe, yogurt griego y fresa. Vaso de 9 onzas empacado en su cajita especial con tarjeta personalizada."),
  P('mini-marquesa-detalle', 'Mini Marquesa', 1, 35000, '/mini-marquesa.jpeg', [], ["Sin Azúcar","Sin Gluten"], false, "Bizcocho de brownie hecho con chocolate semiamargo y arequipe. Decorado con chantilly, arequipe, mermelada de frutos rojos, fresas y arándanos. 100% endulzado con Stevia y libre de trigo. Empacada en Cajita con cinta y tarjeta. Tamaño personal."),
  P('postre-con-helado-nuevo', 'Postre con Helado', 3, 17000, '/postre-con-helado.png', [], ["Sin Azúcar","Sin Gluten"], false, "Postre en capas con torta, arequipe, yogurt griego, frutos secos y helado con colágeno hidrolizado. Sin azúcar y sin gluten."),
  P('mini-brownies-caja', 'Mini Brownies', 3, 23000, '/mini-brownies.png', [['Caja x4',23000],['Caja x8',44000]], ["Sin Azúcar","Sin Gluten","Keto"], false, "Delicioso y melcochudo bizcocho hecho con una mezcla de harina de almendras, harina de arroz, arequipe y chocolate semiamargo, con una capa de arequipe cero azúcar en la mitad, decoración en arequipe, chocolate y chantilly."),
  P('blondie-caja', 'Blondie', 3, 19000, '/blondie.png', [['Caja x2',19000],['Caja x4',36000]], ["Sin Azúcar","Sin Gluten"], false, "Delicioso bizcocho hecho con harina de almendras, harina de arroz, arequipe y chocolate blanco decoración en arequipe."),

  P('box-duo', 'Box Dúo', 1, 45000, '/box-duo.png', [], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false, "Caja de regalo con lazo rojo que incluye 2 brownies bañados en arequipe fit."),
  P('guacal-amor', 'Guacal Amor', 1, 65000, '/guacal-amor.jpeg', [], ["Sin Azúcar","Sin Gluten"], false, "Guacal de madera especial para regalo con minibizcocho y frasco de arequipe."),
  P('guacal-coquette', 'Guacal Coquette', 1, 70000, '/guacal-coquette.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('guacal-premium', 'Guacal Premium', 1, 95000, '/guacal-premium.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('guacal-te-cuido', 'Guacal Te Cuido', 1, 55000, '/guacal-te-cuido.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('mini-box', 'Mini Box', 1, 38000, '/mini-box.jpeg', [], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  P('mini-brownies-x4', 'Mini Brownies x4', 1, 22000, '/mini-brownies-x4.jpeg', [], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  P('mini-cake-love', 'Mini Cake Love', 1, 32000, '/mini-cake-love.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('mini-cake-naranja', 'Mini Cake Naranja', 1, 28000, '/mini-cake-naranja.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('mini-torta-corazon', 'Mini Torta Corazón', 1, 35000, '/mini-torta-corazon.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('caja-compartir', 'Caja Compartir', 1, 50000, '/caja-compartir.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('mini-blondies', 'Mini Blondies', 1, 19000, '/mini-blondies.png', [['Caja x2',19000],['Caja x4',36000]], ["Sin Azúcar","Sin Gluten"], false),
  P('mini-cookies', 'Mini Cookies', 1, 18000, '/mini-cookies.png', [], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  P('mugcake', 'Mugcake', 1, 16000, '/mugcake.png', [], ["Sin Azúcar","Sin Gluten","Entrega Hoy"], false),
  
  P('baguette', 'Baguette', 2, 14000, '/baguette.jpeg', [], ["Sin Azúcar","Sin Gluten"], false, "Pan crocante por fuera y esponjoso por dentro a base de harina de arroz y psyllium."),
  P('focaccia-300g', 'Focaccia 300g', 2, 18000, '/focaccia-300g.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('roscon-relleno', 'Roscón Relleno', 2, 16000, '/roscon-relleno.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('rustico', 'Rústico', 2, 15000, '/rustico.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('con-queso-campesino', 'Con Queso Campesino', 2, 16000, '/con-queso-ampesino.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('con-queso-chitaga', 'Con Queso Chítaga', 2, 17000, '/con-queso-chitaga.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('rollitos-de-queso-chitaga', 'Rollitos de Queso Chítaga', 2, 18000, '/rollitos-de-queso-chitaga.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('con-ajonjoli', 'Con Ajonjolí', 2, 14000, '/con-ajonjoli.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('pan-de-queso-parmesano', 'Pan de Queso Parmesano', 2, 17000, '/pan-de-queso-parmesano.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('pan-de-oregano', 'Pan de Orégano', 2, 14000, '/pan-de-oregano.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('rollitos-de-cuajada-y-nuez', 'Rollitos de Cuajada y Nuez', 2, 19000, '/pan-rollitos-de-cuajada-y-nuece.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('semillas-de-chia-y-ajonjoli', 'Semillas de Chía y Ajonjolí', 2, 15000, '/pan-semillas-de-chia-y-ajonjoli.jpeg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('bocadillo-y-queso-parmesano', 'Bocadillo y Queso Parmesano', 2, 18000, '/pan-bocadillo-y-queso-parmesano.jpg', [], ["Sin Azúcar","Sin Gluten"], false),
  P('ajo-y-finas-hierbas-250g', 'Ajo y Finas Hierbas 250g', 2, 16000, '/pan-ajo-y-finas-hierbas-250g-(Salado).png', [], ["Sin Azúcar","Sin Gluten"], false),
  
  P('3-leches-con-mermelada', '3 Leches con Mermelada', 3, 18000, '/3-leches-con-mermelada.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('3-leches-de-arequipe', '3 Leches de Arequipe', 3, 18000, '/3-leches-de-arequipe.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('red-velvet-3-leches', 'Red Velvet 3 Leches', 3, 19000, '/red-velvet-3-leches.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('alfajores-con-arequipe', 'Alfajores con Arequipe', 3, 15000, '/alfajores-con-arequipe.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('alfajores-con-chocolate', 'Alfajores con Chocolate', 3, 16000, '/alfajores-con-chocolate.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('brownies', 'Brownies', 3, 12000, '/brownies.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('brownies-x2', 'Brownies x2', 3, 20000, '/brownies-x2.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('brownie-con-helado', 'Brownie con Helado', 3, 17000, '/brownie-con-helado.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('postre-brownie-con-helado', 'Postre Brownie con Helado', 3, 18000, '/postre-brownie-con-helado.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('sandwich-de-helado', 'Sandwich de Helado', 3, 15000, '/sandwich-de-helado.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('helados-130g', 'Helados 130g', 3, 12000, '/helados-130g.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('galletas-con-chocolate', 'Galletas con Chocolate', 3, 14000, '/galletas-con-chocolate.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('galletas-semillas', 'Galletas Semillas', 3, 14000, '/galletas-semillas.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('canastilla-de-pan-de-yuca', 'Canastilla de Pan de Yuca', 3, 16000, '/canastilla-de-pan-de-yuca.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('waffle-de-pan-de-yuca', 'Waffle de Pan de Yuca', 3, 15000, '/waffle-de-pan-de-yuca.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('repollas-sin-azucar-y-sin-gluten', 'Repollas Sin Azúcar y Sin Gluten', 3, 16000, '/repollas-sin-azucar-y-sin-gluten.png', [], ["Sin Azúcar","Sin Gluten"], false),
  P('arequipe-artesanal-fit', 'Arequipe Artesanal Fit', 4, 22000, '/arequipe.png', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('mermeladas-naturales', 'Mermeladas Naturales', 4, 18000, '/mermeladas-naturales.jpg', [], ["Sin Azúcar","Sin Gluten","Keto"], false),
  P('arepas-libres-de-gluten', 'Arepas Libres de Gluten', 4, 16000, '/arepas-libres-de-gluten.jpeg', [], ["Sin Azúcar","Sin Gluten"], false)
];

const initialOrders = [
  { id: 'ord-101', code: 'TS-1001', clientName: 'Valentina Gómez', clientPhone: '3000559196', address: 'Cra 35 # 52-20, Apto 402', zone: 'Cabecera / Sotomayor / Prado', deliveryDate: '2026-11-09', deliveryTime: '3:30 PM', items: [{ productName: 'Torta de Arequipe Saludable', portion: '8 porc', quantity: 1, price: 87000 }, { productName: 'Brownies Melcochudos', portion: 'Caja x4', quantity: 1, price: 36000 }], total: 128000, status: 'En Cocina', paymentMethod: 'PAGADO NEQUI', notes: 'Cliente habitual. Entregar antes de las 4 PM.' },
  { id: 'ord-102', code: 'TS-1002', clientName: 'Dr. Carlos Mendoza', clientPhone: '3104567890', address: 'Calle 48 # 28-15, Consultorio 301', zone: 'Centro / San Francisco', deliveryDate: '2026-11-09', deliveryTime: '4:00 PM', items: [{ productName: 'Pan Ajo Asado & Finas Hierbas (250g)', quantity: 2, price: 16000 }, { productName: 'Arequipe Artesanal Fit (Frasco 280g)', quantity: 1, price: 22000 }], total: 62000, status: 'En Cocina', paymentMethod: 'PAGADO BANCOLOMBIA', notes: 'Llamar al llegar.' }
];

const getGoogleCalendarUrl = (order) => {
  const title = 'Entrega TS: ' + order.clientName + ' (' + order.code + ')';
  const items = order.items.map(i => i.quantity + 'x ' + i.productName + (i.portion ? ' (' + i.portion + ')' : '')).join(', ');
  const details = 'Pastelería Territorio Saludable S.A.S.\\nPedido: ' + order.code + '\\nCliente: ' + order.clientName + '\\nTel: +' + order.clientPhone + '\\nDir: ' + order.address + '\\nZona: ' + order.zone + '\\nTotal: ' + formatCOP(order.total) + '\\nPago: ' + order.paymentMethod + '\\n\\nItems:\\n' + items + '\\n\\nNotas: ' + (order.notes || 'Ninguna');
  const loc = order.address + ', ' + order.zone + ', Bucaramanga, Colombia';
  const d = (order.deliveryDate || new Date().toISOString().slice(0, 10)).replace(/-/g, '');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + d + 'T100000/' + d + 'T110000&details=' + encodeURIComponent(details) + '&location=' + encodeURIComponent(loc);
};

export default function Page() {
  const [currentView, setCurrentView] = useState('public');
  const [authRole, setAuthRole] = useState(null);
  const [adminTab, setAdminTab] = useState('inventario');

  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [products, setProducts] = useState(initialProducts);
  // Pedidos: del bot y registrados a mano, guardados en la base de datos
  const [pedidosBot, setPedidosBot] = useState([]);
  const [pedidosPanel, setPedidosPanel] = useState({ manuales: [], estados: {} });
  const [zones, setZones] = useState(INITIAL_ZONES);

  const [selectedCategory, setSelectedCategory] = useState('Tortas Saludables');
  const [selectedTag, setSelectedTag] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [toastMessage, setToastMessage] = useState(null);
  const [passwordModalTarget, setPasswordModalTarget] = useState(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [editingProduct, setEditingProduct] = useState(null);
  const [newOrderModalOpen, setNewOrderModalOpen] = useState(false);
  const [selectedOrderDetail, setSelectedOrderDetail] = useState(null);
  const [notaEnEdicion, setNotaEnEdicion] = useState(null);

  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState(CATEGORIES[0]);
  const [formPrice, setFormPrice] = useState(80000);
  const [formDescription, setFormDescription] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('/torta-moka.png');
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [confirmarBorrarId, setConfirmarBorrarId] = useState(null);
  const [buscarInventario, setBuscarInventario] = useState('');
  const [buscarZona, setBuscarZona] = useState('');
  const [borradorTextos, setBorradorTextos] = useState(null);
  const [catalogoEnServidor, setCatalogoEnServidor] = useState(false);
  const [verificandoClave, setVerificandoClave] = useState(false);
  const [formAvailable, setFormAvailable] = useState(true);
  const [formRequiresNotice, setFormRequiresNotice] = useState(true);
  const [formDias, setFormDias] = useState(1);
  const [formSizes, setFormSizes] = useState([]);
  const [formSabores, setFormSabores] = useState([]);
  const [formTarjeta, setFormTarjeta] = useState(false);
  const [formExtras, setFormExtras] = useState([]);
  const [formRecargo, setFormRecargo] = useState(false);
  const [formAnticipo, setFormAnticipo] = useState(false);
  const [filtroCatInventario, setFiltroCatInventario] = useState('Todas');
  const [borradorCategorias, setBorradorCategorias] = useState(null);
  const [borradorPreguntas, setBorradorPreguntas] = useState(null);
  const [nuevaCategoria, setNuevaCategoria] = useState({ nombre: '', emoji: '✨', descripcion: '' });
  const [selectedSabores, setSelectedSabores] = useState({});

  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState(DEFAULT_CONFIG.whatsappPhone);
  const [newAddress, setNewAddress] = useState('');
  const [newZone, setNewZone] = useState(INITIAL_ZONES[0]?.name || 'Cabecera');
  const [newDeliveryDate, setNewDeliveryDate] = useState('2026-11-09');
  const [newDeliveryTime, setNewDeliveryTime] = useState('11:00 AM');
  const [newOrderProdId, setNewOrderProdId] = useState(initialProducts[0]?.id || 'torta-moka');
  const [newOrderPortion, setNewOrderPortion] = useState('');
  const [newOrderNotes, setNewOrderNotes] = useState('');
  const [newPaymentMethod, setNewPaymentMethod] = useState('PAGADO NEQUI');

  const [cfgName, setCfgName] = useState(DEFAULT_CONFIG.businessName);
  const [cfgPhone, setCfgPhone] = useState(DEFAULT_CONFIG.whatsappPhone);
  const [cfgInsta, setCfgInsta] = useState(DEFAULT_CONFIG.instagramUrl);
  const [cfgFace, setCfgFace] = useState(DEFAULT_CONFIG.facebookUrl);
  const [cfgMonFri, setCfgMonFri] = useState(DEFAULT_CONFIG.hoursMonFri);
  const [cfgSat, setCfgSat] = useState(DEFAULT_CONFIG.hoursSat);
  const [cfgSun, setCfgSun] = useState(DEFAULT_CONFIG.hoursSun);
  const [cfgEmbedUrl, setCfgEmbedUrl] = useState(DEFAULT_CONFIG.calendarEmbedUrl);
  const [cfgDatosPago, setCfgDatosPago] = useState(DEFAULT_CONFIG.datosPago);
  const [cfgRecargo, setCfgRecargo] = useState(String(DEFAULT_CONFIG.recargoTortas));

  const [newAdminPwd, setNewAdminPwd] = useState('');
  const [privado, setPrivado] = useState({ aprobadores: '', produccion: '', calendarioUrl: '', calendarioCorreos: '', recordatorios: '1440,120', correosResumen: '' });
  const [resumenVista, setResumenVista] = useState(null);
  const [diagnostico, setDiagnostico] = useState({ errores: [], remitentes: [] });
  const [privadoCargado, setPrivadoCargado] = useState(false);
  const [newPanaderoPwd, setNewPanaderoPwd] = useState('');
  const [selectedCalDateStr, setSelectedCalDateStr] = useState('2026-11-09');

  const showToast = (msg) => { setToastMessage(msg); setTimeout(() => setToastMessage(null), 3000); };

  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast(`Teléfono ${text} copiado 📋`);
    }
  };

  const aplicarConfig = (parsed) => {
    if (!parsed) return;
    setConfig(prev => ({ ...prev, ...parsed }));
    setCfgName(parsed.businessName || DEFAULT_CONFIG.businessName);
    setCfgPhone(parsed.whatsappPhone || DEFAULT_CONFIG.whatsappPhone);
    setCfgInsta(parsed.instagramUrl || DEFAULT_CONFIG.instagramUrl);
    setCfgFace(parsed.facebookUrl || DEFAULT_CONFIG.facebookUrl);
    setCfgMonFri(parsed.hoursMonFri || DEFAULT_CONFIG.hoursMonFri);
    setCfgSat(parsed.hoursSat || DEFAULT_CONFIG.hoursSat);
    setCfgSun(parsed.hoursSun || DEFAULT_CONFIG.hoursSun);
    setCfgEmbedUrl(parsed.calendarEmbedUrl || DEFAULT_CONFIG.calendarEmbedUrl);
    setCfgDatosPago(parsed.datosPago || DEFAULT_CONFIG.datosPago);
    setCfgRecargo(String(parsed.recargoTortas ?? DEFAULT_CONFIG.recargoTortas));
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const role = sessionStorage.getItem('ts_auth_role');
      const token = sessionStorage.getItem('ts_token');
      if (role && token) setAuthRole(role);
    } catch (e) {
      console.error(e);
    }

    // Catálogo oficial: viene de la base de datos para que todos vean lo mismo.
    fetch('/api/catalogo', { cache: 'no-store' })
      .then(r => r.json())
      .then(data => {
        if (data.productos && data.productos.length) {
          setProducts(data.productos);
          setCatalogoEnServidor(true);
        } else {
          // Aún no hay nada en la base de datos: usamos lo que haya en este navegador.
          try {
            const prd = localStorage.getItem('ts_products_catalog_v8');
            if (prd) {
              const parsed = JSON.parse(prd);
              if (Array.isArray(parsed) && parsed.length >= 75) setProducts(parsed);
            }
          } catch (e) { console.error(e); }
        }
        if (data.config) aplicarConfig(data.config);
        else {
          try { const cfg = localStorage.getItem('ts_config_v2'); if (cfg) aplicarConfig(JSON.parse(cfg)); } catch (e) { console.error(e); }
        }
        if (Array.isArray(data.zonas)) setZones(data.zonas);
        else {
          try { const zn = localStorage.getItem('ts_zones_v1'); if (zn) { const parsed = JSON.parse(zn); if (Array.isArray(parsed)) setZones(parsed); } } catch (e) { console.error(e); }
        }
      })
      .catch(e => console.error('No se pudo cargar el catálogo:', e));
  }, []);


  // ---------- Conexión con el servidor (solo administrador) ----------
  const cerrarSesionLocal = () => {
    setAuthRole(null);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('ts_auth_role');
      sessionStorage.removeItem('ts_token');
    }
    setCurrentView('public');
  };

  const apiAdmin = async (url, opciones = {}) => {
    const token = typeof window !== 'undefined' ? sessionStorage.getItem('ts_token') : '';
    const res = await fetch(url, {
      ...opciones,
      headers: { ...(opciones.headers || {}), Authorization: 'Bearer ' + (token || '') }
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      cerrarSesionLocal();
      throw new Error(data.error || 'Tu sesión venció. Vuelve a ingresar la clave.');
    }
    if (!res.ok) throw new Error(data.error || 'No se pudo guardar.');
    return data;
  };

  const guardarProductosServidor = async (lista) => {
    setProducts(lista);
    try {
      await apiAdmin('/api/admin/productos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productos: lista })
      });
      setCatalogoEnServidor(true);
      return true;
    } catch (e) {
      showToast('⚠️ ' + e.message);
      return false;
    }
  };

  const guardarAjustesServidor = async (cambios) => {
    try {
      await apiAdmin('/api/admin/ajustes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cambios)
      });
      return true;
    } catch (e) {
      showToast('⚠️ ' + e.message);
      return false;
    }
  };

  const guardarZonas = (lista) => {
    setZones(lista);
    guardarAjustesServidor({ zonas: lista });
  };

  const cambiarClaveServidor = async (rol, nueva, limpiar) => {
    try {
      await apiAdmin('/api/admin/clave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rol, nueva })
      });
      limpiar();
      showToast(rol === 'admin' ? '✓ Clave Admin cambiada' : '✓ Clave Panadero cambiada');
    } catch (e) {
      showToast('⚠️ ' + e.message);
    }
  };

  // Achica la foto en el celular/computador antes de subirla (más rápida y liviana).
  const comprimirImagen = (file) => new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 1200;
      let w = img.naturalWidth, h = img.naturalHeight;
      if (w > max || h > max) {
        const r = Math.min(max / w, max / h);
        w = Math.round(w * r); h = Math.round(h * r);
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob(b => b ? resolve(b) : reject(new Error('No se pudo procesar la foto.')), 'image/jpeg', 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('No se pudo leer la foto. Prueba con otra en formato JPG o PNG.')); };
    img.src = url;
  });

  const handleSubirFoto = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setSubiendoFoto(true);
    try {
      const comprimida = await comprimirImagen(file);
      const data = await apiAdmin('/api/admin/foto', {
        method: 'POST',
        headers: { 'Content-Type': 'image/jpeg' },
        body: comprimida
      });
      setFormImageUrl(data.url);
      showToast('✓ Foto subida');
    } catch (err) {
      showToast('⚠️ ' + err.message);
    } finally {
      setSubiendoFoto(false);
    }
  };

  const handleVerifyPassword = async (e) => {
    e.preventDefault();
    const clave = passwordInput.trim();
    if (!clave) return;
    setVerificandoClave(true);
    setPasswordError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clave })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.rol !== 'admin') {
        setPasswordError(data.error || 'Clave incorrecta');
        return;
      }
      sessionStorage.setItem('ts_token', data.token);
      sessionStorage.setItem('ts_auth_role', 'admin');
      setAuthRole('admin');
      setCurrentView('admin');
      setPasswordModalTarget(null);
      showToast('✓ Bienvenido Administrador');
      // Primera vez: copia el catálogo actual a la base de datos.
      if (!catalogoEnServidor) {
        const ok = await guardarProductosServidor(products);
        if (ok) await guardarAjustesServidor({ config, zonas: zones });
      }
    } catch (err) {
      setPasswordError('No se pudo verificar la clave. Revisa tu conexión.');
    } finally {
      setVerificandoClave(false);
    }
  };

  const handleLogout = () => {
    cerrarSesionLocal();
    showToast('Sesión cerrada');
  };

  const navigateTo = (view) => {
    if (view === 'public') { setCurrentView('public'); return; }
    if (authRole === 'admin') { setCurrentView(view); return; }
    setPasswordModalTarget(view);
    setPasswordInput('');
    setPasswordError('');
  };

  const handleSaveGeneralConfig = (e) => {
    e.preventDefault();
    const updated = {
      ...config,
      businessName: cfgName.trim(),
      whatsappPhone: cfgPhone.trim(),
      instagramUrl: cfgInsta.trim(),
      facebookUrl: cfgFace.trim(),
      hoursMonFri: cfgMonFri.trim(),
      hoursSat: cfgSat.trim(),
      hoursSun: cfgSun.trim(),
      calendarEmbedUrl: cfgEmbedUrl.trim(),
      recargoTortas: Number(String(cfgRecargo).replace(/\D/g, '')) || 0
    };
    setConfig(updated);
    guardarAjustesServidor({ config: updated }).then(ok => { if (ok) showToast('✓ Configuración General Guardada'); });
  };

  // Sube o baja el producto respecto al vecino visible (dentro de la categoría filtrada)
  const handleMoveProduct = (id, dir) => {
    const visibles = products.filter(p => filtroCatInventario === 'Todas' || estaEnCategoria(p, filtroCatInventario));
    const pos = visibles.findIndex(p => p.id === id);
    const vecino = visibles[dir === 'up' ? pos - 1 : pos + 1];
    if (pos === -1 || !vecino) return;
    const updated = [...products];
    const a = updated.findIndex(p => p.id === id);
    const b = updated.findIndex(p => p.id === vecino.id);
    [updated[a], updated[b]] = [updated[b], updated[a]];
    guardarProductosServidor(updated);
    showToast('Producto movido ' + (dir === 'up' ? 'arriba ⬆️' : 'abajo ⬇️'));
  };

  const listaInventario = products.filter(p => filtroCatInventario === 'Todas' || estaEnCategoria(p, filtroCatInventario));
  const esPrimeroVisible = (id) => listaInventario[0]?.id === id;
  const esUltimoVisible = (id) => listaInventario[listaInventario.length - 1]?.id === id;

  const handleToggleProduct = (id) => {
    guardarProductosServidor(products.map(p => p.id === id ? { ...p, available: !p.available } : p));
  };

  const handleOpenEditProduct = (prod) => {
    if (prod) {
      setEditingProduct(prod);
      setFormName(prod.name || '');
      setFormCategory(prod.category || CATEGORIES[0]);
      setFormPrice(prod.price || 80000);
      setFormDescription(prod.description || '');
      setFormImageUrl(prod.imageUrl || '/torta-moka.png');
      setFormAvailable(prod.available ?? true);
      setFormRequiresNotice(prod.requiresNotice ?? true);
      setFormDias(Number(prod.diasAnticipacion) > 0 ? Number(prod.diasAnticipacion) : ((prod.requiresNotice ?? true) ? 1 : 0));
      setFormSizes(prod.sizes ? prod.sizes.map(s => ({ portions: s.portions, price: s.price })) : []);
      setFormSabores(Array.isArray(prod.sabores) ? prod.sabores.map(x => ({ ...x })) : []);
      setFormTarjeta(llevaTarjeta(prod));
      setFormExtras(Array.isArray(prod.extraCategorias) ? prod.extraCategorias : []);
      const esTortaP = prod.category === 'Tortas Saludables' || /\btortas?\b/i.test(prod.name || '');
      setFormRecargo(typeof prod.recargoDomicilio === 'boolean' ? prod.recargoDomicilio : (prod.enCarro === true || esTortaP));
      setFormAnticipo(typeof prod.anticipo === 'boolean' ? prod.anticipo : (esTortaP || /guacal/i.test(prod.name || '')));
    } else {
      setEditingProduct({ id: 'NEW_PRODUCT' });
      setFormName('');
      setFormCategory(CATEGORIES.includes(filtroCatInventario) ? filtroCatInventario : CATEGORIES[0]);
      setFormPrice(20000);
      setFormDescription('');
      setFormImageUrl('/torta-moka.png');
      setFormAvailable(true);
      setFormRequiresNotice(false);
      setFormDias(0);
      setFormSizes([]);
      setFormSabores([]);
      setFormTarjeta(false);
      setFormRecargo(false);
      setFormAnticipo(false);
      // Si estás viendo una categoría de temporada, el producto nuevo queda marcado en ella
      setFormExtras(filtroCatInventario !== 'Todas' && !CATEGORIES.includes(filtroCatInventario) ? [filtroCatInventario] : []);
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formName.trim()) return;
    const sizes = formSizes.map(s => ({ portions: s.portions, price: Number(s.price), label: s.portions + ' (' + formatCOP(Number(s.price)) + ')' }));
    const sabores = formSabores.filter(x => x.nombre && x.nombre.trim()).map(x => ({ nombre: x.nombre.trim(), disponible: x.disponible !== false }));
    if (editingProduct && editingProduct.id && editingProduct.id !== 'NEW_PRODUCT') {
      guardarProductosServidor(products.map(p => p.id === editingProduct.id ? { ...p, name: formName.trim(), category: formCategory, price: Number(formPrice), description: formDescription.trim(), imageUrl: ensureSlash(formImageUrl), available: formAvailable, requiresNotice: formDias > 0, diasAnticipacion: formDias, sizes, sabores, tarjeta: formTarjeta, extraCategorias: formExtras.filter(c => c !== formCategory), recargoDomicilio: formRecargo, anticipo: formAnticipo } : p));
      showToast('✓ Producto actualizado');
    } else {
      guardarProductosServidor([{ id: 'prod-' + Date.now(), name: formName.trim(), category: formCategory, price: Number(formPrice), description: formDescription.trim(), imageUrl: ensureSlash(formImageUrl), available: formAvailable, requiresNotice: formDias > 0, diasAnticipacion: formDias, features: ['Sin Azúcar', 'Sin Gluten'], sizes, sabores, tarjeta: formTarjeta, extraCategorias: formExtras.filter(c => c !== formCategory), recargoDomicilio: formRecargo, anticipo: formAnticipo }, ...products]);
      showToast('✓ Nuevo producto agregado');
    }
    setEditingProduct(null);
  };

  useEffect(() => {
    if (authRole !== 'admin' || adminTab !== 'configuracion' || privadoCargado) return;
    apiAdmin('/api/admin/privado')
      .then(d => { setPrivado(prev => ({ ...prev, ...(d.privado || {}) })); setDiagnostico({ errores: d.errores || [], remitentes: d.remitentes || [] }); setPrivadoCargado(true); })
      .catch(() => {});
  }, [authRole, adminTab, privadoCargado]);

  // Al entrar al panel o cambiar de pestaña, se recarga lo último guardado
  // (así nadie edita una copia vieja y la guarda encima de lo nuevo).
  const recargarCatalogo = async () => {
    try {
      const data = await (await fetch('/api/catalogo', { cache: 'no-store' })).json();
      if (data.productos && data.productos.length) setProducts(data.productos);
      if (data.config) aplicarConfig(data.config);
      if (Array.isArray(data.zonas)) setZones(data.zonas);
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    if (authRole === 'admin' && currentView === 'admin') recargarCatalogo();
  }, [authRole, currentView, adminTab]);

  useEffect(() => {
    if (adminTab !== 'configuracion') return;
    const b = {};
    CAMPOS_TEXTO.forEach(k => { b[k] = config[k] ?? DEFAULT_CONFIG[k]; });
    // Si aún no hay datos de pago separados, se muestra el texto anterior en "Otros"
    if (!b.pagoNequi && !b.pagoDavivienda && !b.pagoBancolombia && !b.pagoOtros && config.datosPago) b.pagoOtros = config.datosPago;
    setBorradorTextos(b);
  }, [adminTab, config]);

  useEffect(() => {
    if (adminTab !== 'configuracion') return;
    setBorradorCategorias(categoriasDe(config).map(c => ({ ...c })));
    setBorradorPreguntas(preguntasDe(config).map(p => ({ ...p })));
  }, [adminTab, config]);

  const cambiarPregunta = (i, campo, valor) => setBorradorPreguntas(prev => prev.map((p, x) => x === i ? { ...p, [campo]: valor } : p));
  const guardarPreguntas = async () => {
    const preguntas = borradorPreguntas
      .map(p => ({ pregunta: (p.pregunta || '').trim(), respuesta: (p.respuesta || '').trim(), claves: (p.claves || '').trim() }))
      .filter(p => p.pregunta && p.respuesta);
    const updated = { ...config, preguntas };
    setConfig(updated);
    if (await guardarAjustesServidor({ config: updated })) showToast('✓ Preguntas frecuentes guardadas');
  };

  const cambiarCategoria = (i, campo, valor) => setBorradorCategorias(prev => prev.map((c, x) => x === i ? { ...c, [campo]: valor } : c));
  const moverCategoria = (i, dir) => setBorradorCategorias(prev => {
    const j = i + dir;
    if (j < 0 || j >= prev.length) return prev;
    const l = [...prev];
    [l[i], l[j]] = [l[j], l[i]];
    return l;
  });
  const quitarCategoria = (i) => {
    const c = borradorCategorias[i];
    const principales = products.filter(p => p.category === c.nombre).length;
    if (principales) { showToast(`⚠️ ${principales} producto(s) tienen "${c.nombre}" como categoría principal. Cámbialos primero o mejor ocúltala.`); return; }
    setBorradorCategorias(prev => prev.filter((_, x) => x !== i));
  };
  const agregarCategoria = () => {
    const nombre = nuevaCategoria.nombre.trim();
    if (!nombre) return;
    if (borradorCategorias.some(c => c.nombre.toLowerCase() === nombre.toLowerCase())) { showToast('⚠️ Ya existe una categoría con ese nombre'); return; }
    let id = slugCategoria(nombre);
    while (borradorCategorias.some(c => c.id === id)) id += '-2';
    setBorradorCategorias(prev => [{ nombre, id, emoji: nuevaCategoria.emoji.trim(), descripcion: nuevaCategoria.descripcion.trim(), visible: true, fija: false }, ...prev]);
    setNuevaCategoria({ nombre: '', emoji: '✨', descripcion: '' });
  };
  const guardarCategorias = async () => {
    const categorias = borradorCategorias.map(c => ({ nombre: c.nombre.trim(), id: c.id, emoji: (c.emoji || '').trim(), descripcion: (c.descripcion || '').trim(), visible: c.visible !== false }));
    const updated = { ...config, categorias };
    setConfig(updated);
    const ok = await guardarAjustesServidor({ config: updated });
    // Quita de los productos las categorías adicionales que ya no existen
    const nombres = categorias.map(c => c.nombre);
    if (products.some(p => (p.extraCategorias || []).some(x => !nombres.includes(x)))) {
      guardarProductosServidor(products.map(p => p.extraCategorias ? { ...p, extraCategorias: p.extraCategorias.filter(x => nombres.includes(x)) } : p));
    }
    if (ok) showToast('✓ Categorías guardadas');
  };

  const guardarTextos = async () => {
    const updated = { ...config, ...borradorTextos };
    updated.datosPago = componerDatosPago(updated) || config.datosPago || '';
    setConfig(updated);
    setCfgMonFri(updated.hoursMonFri || '');
    setCfgSat(updated.hoursSat || '');
    setCfgSun(updated.hoursSun || '');
    const ok = await guardarAjustesServidor({ config: updated });
    if (ok) showToast('✓ Textos y pagos guardados');
  };

  const guardarPrivado = async () => {
    try {
      await apiAdmin('/api/admin/privado', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ privado })
      });
      showToast('✓ Avisos y calendario guardados');
    } catch (e) {
      showToast('⚠️ ' + e.message);
    }
  };

  // Activa o agota un sabor sin abrir el formulario.
  const handleToggleSabor = (prodId, idx) => {
    guardarProductosServidor(products.map(p => {
      if (p.id !== prodId) return p;
      const sabores = (p.sabores || []).map((x, i) => i === idx ? { ...x, disponible: x.disponible === false } : x);
      return { ...p, sabores };
    }));
  };

  const ChipsSabores = ({ prod }) => (!prod.sabores || prod.sabores.length === 0) ? null : (
    <div className="flex flex-wrap gap-1 mt-1.5">
      {prod.sabores.map((x, i) => (
        <button
          key={x.nombre + i}
          onClick={() => handleToggleSabor(prod.id, i)}
          className={'px-2 py-0.5 rounded-full text-[10px] font-bold border ' + (x.disponible !== false ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-stone-100 border-stone-200 text-stone-400 line-through')}
          title={x.disponible !== false ? 'Toca para marcar agotado' : 'Toca para marcar disponible'}
        >
          {x.nombre}
        </button>
      ))}
    </div>
  );

  // Borrar en dos toques (sin ventanas emergentes del navegador, que algunos bloquean).
  const handleDeleteProduct = (id) => {
    if (confirmarBorrarId !== id) {
      setConfirmarBorrarId(id);
      showToast('Toca otra vez 🗑 para confirmar');
      setTimeout(() => setConfirmarBorrarId(actual => (actual === id ? null : actual)), 4000);
      return;
    }
    setConfirmarBorrarId(null);
    guardarProductosServidor(products.filter(p => p.id !== id));
    showToast('Producto eliminado');
  };

  const handleSaveNewOrder = (e) => {
    e.preventDefault();
    const prod = products.find(p => p.id === newOrderProdId) || products[0];
    const portionObj = prod.sizes && prod.sizes.find(s => s.portions === newOrderPortion);
    const itemPrice = portionObj ? portionObj.price : prod.price;
    const newOrd = {
      id: 'ord-' + Date.now(),
      code: 'TS-M' + String(Date.now()).slice(-4),
      clientName: newClientName.trim() || 'Cliente Mostrador',
      clientPhone: newClientPhone.trim() || config.whatsappPhone,
      address: newAddress.trim() || 'Recoge en Tienda',
      zone: newZone,
      deliveryDate: newDeliveryDate,
      deliveryTime: newDeliveryTime,
      items: [{ productName: prod.name, portion: newOrderPortion || undefined, quantity: 1, price: itemPrice }],
      total: itemPrice,
      status: 'Pendiente',
      paymentMethod: newPaymentMethod,
      notes: newOrderNotes.trim()
    };
    setNewOrderModalOpen(false);
    guardarPedidosPanel({ ...pedidosPanel, manuales: [{ ...newOrd, creado: new Date().toISOString() }, ...pedidosPanel.manuales] }, '✓ Pedido registrado');
    apiAdmin('/api/admin/pedidos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orden: newOrd }) })
      .then(r => showToast(r.ok ? '✓ Pedido registrado y agregado al calendario' : '⚠️ Pedido registrado, pero no se pudo crear el evento del calendario'))
      .catch(() => showToast('⚠️ Pedido registrado, pero no se pudo crear el evento del calendario'));
  };

  const saboresDisponibles = (product) => (product.sabores || []).filter(x => x.disponible !== false);

  const handleOrderWhatsApp = (product) => {
    const selPortion = selectedSizes[product.id] || (product.sizes && product.sizes[0] && product.sizes[0].portions);
    const sizeObj = product.sizes && product.sizes.find(s => s.portions === selPortion);
    const pr = sizeObj ? sizeObj.price : product.price;
    const disponibles = saboresDisponibles(product);
    const sabor = disponibles.length ? (selectedSabores[product.id] && disponibles.some(x => x.nombre === selectedSabores[product.id]) ? selectedSabores[product.id] : disponibles[0].nombre) : null;
    const detalles = [sizeObj ? sizeObj.portions : null, sabor ? 'Sabor: ' + sabor : null].filter(Boolean);
    const txt = 'Quiero pedir: ' + product.name + (detalles.length ? ' (' + detalles.join(', ') + ')' : '') + ' - ' + formatCOP(pr);
    window.open('https://wa.me/' + config.whatsappPhone + '?text=' + encodeURIComponent(txt), '_blank');
  };

  const todasCategorias = useMemo(() => categoriasDe(config), [config]);
  const categoriasPublicas = useMemo(() => [...todasCategorias.filter(c => c.visible !== false), CATEGORIA_INMEDIATA], [todasCategorias]);
  const categoriaActual = categoriasPublicas.find(c => c.nombre === selectedCategory) || categoriasPublicas[0] || CATEGORIAS_BASE[0];

  useEffect(() => {
    if (!categoriasPublicas.length) return;
    if (!categoriasPublicas.some(c => c.nombre === selectedCategory)) setSelectedCategory(categoriasPublicas[0].nombre);
  }, [categoriasPublicas, selectedCategory]);

  // Los enlaces del bot (…/#detalles, …/#amor-y-amistad) abren directo esa categoría
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const desdeHash = () => {
      const h = decodeURIComponent(window.location.hash.replace('#', ''));
      const c = categoriasPublicas.find(x => x.id === h);
      if (c) setSelectedCategory(c.nombre);
    };
    desdeHash();
    window.addEventListener('hashchange', desdeHash);
    return () => window.removeEventListener('hashchange', desdeHash);
  }, [categoriasPublicas]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (categoriaActual && categoriaActual.especial) { if (p.available === false || diasAnticipacionProducto(p) > 0) return false; }
      else if (categoriaActual && !estaEnCategoria(p, categoriaActual.nombre)) return false;
      if (selectedTag !== 'Todas') {
        if (selectedTag === 'Entrega Hoy' && p.requiresNotice) return false;
        if (selectedTag === 'Con Anticipación' && !p.requiresNotice) return false;
        if (['Keto', 'Sin Gluten', 'Sin Azúcar', 'Sin Lácteos'].includes(selectedTag)) {
          if (!p.features || !p.features.includes(selectedTag)) return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || (p.features && p.features.some(f => f.toLowerCase().includes(q))) || (p.description && p.description.toLowerCase().includes(q));
      }
      return true;
    });
  }, [products, categoriaActual, selectedTag, searchQuery]);

  const ETIQUETA_PAGO_BOT = { ESPERA_DOMICILIO: 'Falta valor domicilio', ESPERA_PAGO: 'Esperando pago', POR_VERIFICAR: 'Comprobante por verificar', POR_CONFIRMAR: 'Contra entrega por confirmar' };
  const orders = useMemo(() => {
    const delBot = pedidosBot.map(p => {
      const cambios = pedidosPanel.estados[p.codigo] || {};
      const saldo = Number(p.saldo) || 0;
      const pago = p.estado !== 'APROBADO'
        ? (ETIQUETA_PAGO_BOT[p.estado] || p.estado)
        : (p.formaPago === 'contraentrega' && saldo > 0 ? 'Contra entrega: cobrar ' + formatCOP(saldo) : 'Pagado (bot)');
      return {
        id: p.codigo, code: p.codigo, origen: 'bot', estadoBot: p.estado,
        clientName: p.nombre || '', clientPhone: p.recibeTelefono || String(p.telefono || '').replace(/^57/, ''),
        address: p.entrega === 'tienda' ? 'Recoge en tienda' : (p.direccion || ''), zone: p.sectorNombre || '',
        deliveryDate: p.fecha || '', deliveryTime: p.hora || '',
        items: (p.carrito || []).map(i => ({ productName: i.nombre, portion: [i.porcion, i.sabor ? 'sabor ' + i.sabor : null].filter(Boolean).join(', ') || undefined, quantity: 1, price: i.precio })),
        total: Number(p.total) || 0,
        status: cambios.status || 'Pendiente',
        paymentMethod: pago,
        notes: cambios.notes !== undefined ? cambios.notes : [p.mensajeTarjeta ? 'Tarjeta: ' + p.mensajeTarjeta : '', p.notas || ''].filter(Boolean).join(' · ')
      };
    });
    const manuales = pedidosPanel.manuales.map(o => ({ ...o, origen: 'manual' }));
    return [...manuales, ...delBot].sort((a, b) => String(b.deliveryDate).localeCompare(String(a.deliveryDate)));
  }, [pedidosBot, pedidosPanel]);

  const cargarPedidos = async () => {
    try {
      const d = await apiAdmin('/api/admin/pedidos');
      setPedidosBot(d.bot || []);
      setPedidosPanel(d.panel || { manuales: [], estados: {} });
    } catch (e) { console.error(e); }
  };

  const guardarPedidosPanel = async (nuevo, aviso) => {
    setPedidosPanel(nuevo);
    try {
      await apiAdmin('/api/admin/pedidos', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ panel: nuevo }) });
      if (aviso) showToast(aviso);
    } catch (e) { showToast('⚠️ ' + e.message); }
  };

  // Cambia estado o nota de cualquier pedido (del bot o manual) y lo guarda
  const actualizarPedido = (ord, cambios, aviso) => {
    if (ord.origen === 'bot') {
      const actual = pedidosPanel.estados[ord.code] || {};
      guardarPedidosPanel({ ...pedidosPanel, estados: { ...pedidosPanel.estados, [ord.code]: { ...actual, ...cambios } } }, aviso);
    } else {
      guardarPedidosPanel({ ...pedidosPanel, manuales: pedidosPanel.manuales.map(o => o.id === ord.id ? { ...o, ...cambios } : o) }, aviso);
    }
  };

  useEffect(() => {
    if (authRole === 'admin' && currentView === 'admin' && ['pedidos', 'calendario'].includes(adminTab)) cargarPedidos();
  }, [authRole, currentView, adminTab]);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (statusFilter === 'Todos') return true;
      return o.status === statusFilter;
    });
  }, [orders, statusFilter]);

  // El calendario solo muestra lo confirmado: pedidos del bot aprobados por Camila y órdenes manuales (sin cancelados)
  const ordenesAgendadas = useMemo(() => orders.filter(o => o.status !== 'Cancelado' && (o.origen !== 'bot' || o.estadoBot === 'APROBADO')), [orders]);

  const calendarOrdersForDate = useMemo(() => {
    return ordenesAgendadas.filter(o => o.deliveryDate === selectedCalDateStr);
  }, [ordenesAgendadas, selectedCalDateStr]);

  const daysWithOrders = useMemo(() => {
    const set = new Set();
    ordenesAgendadas.forEach(o => {
      if (o.deliveryDate) set.add(o.deliveryDate);
    });
    return set;
  }, [ordenesAgendadas]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#241E19] flex flex-col font-sans selection:bg-[#2D5A27] selection:text-white">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#241E19] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-stone-700">
          <Sparkles className="text-amber-400" size={16} />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* BANNER SUPERIOR INFORMATIVO */}
      <div className="bg-[#1C3A27] text-emerald-100 py-2 px-3 text-[11px] font-medium tracking-wide border-b border-emerald-900/50">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-1 text-center">
          <div className="flex items-center gap-1.5 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
            <p className="font-semibold text-[11px] leading-tight">{config.anuncio ?? DEFAULT_CONFIG.anuncio}</p>
          </div>
          <div className="w-full flex items-center justify-between text-[10px] text-emerald-200/90 pt-0.5 border-t border-emerald-800/60 px-2">
            <span className="truncate">🕒 {config.hoursMonFri}</span>
            <span className="truncate">📍 Bucaramanga y Área Metropolitana</span>
          </div>
        </div>
      </div>

      {/* HEADER PRINCIPAL */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EAE2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          
          <button onClick={() => navigateTo('public')} className="flex items-center gap-3 text-left cursor-pointer group min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#2D5A27] flex items-center justify-center text-white shadow-xs shrink-0 overflow-hidden relative group-hover:scale-105 transition-transform">
              <img 
                src="/logo.jpg" 
                alt="Territorio Saludable Logo" 
                className="w-full h-full object-cover z-10"
                onError={(e) => { 
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/logo.jpg';
                }}
              />
              <Sprout className="w-6 h-6 text-emerald-200 absolute" />
            </div>
            <div className="min-w-0">
              <span className="font-serif text-xl sm:text-2xl font-bold text-[#2D5A27] block tracking-tight leading-none">
                {config.businessName}
              </span>
              <span className="text-[7px] sm:text-[8px] uppercase tracking-widest text-[#8C533C] font-bold block mt-1">
                PASTELERÍA SANA • PEDIDOS WHATSAPP
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a 
              href={config.instagramUrl} 
              target="_blank" 
              rel="noreferrer" 
              className={(authRole ? 'hidden sm:flex ' : 'flex ') + 'w-9 h-9 rounded-full bg-[#EFE8DC] hover:bg-[#E3D9C6] items-center justify-center text-[#5C4033] transition shadow-2xs'}
              title="Instagram Oficial"
            >
              <Instagram size={17} />
            </a>

            <a 
              href={config.facebookUrl} 
              target="_blank" 
              rel="noreferrer" 
              className={(authRole ? 'hidden sm:flex ' : 'flex ') + 'w-9 h-9 rounded-full bg-[#EFE8DC] hover:bg-[#E3D9C6] items-center justify-center text-[#5C4033] transition shadow-2xs'}
              title="Facebook Oficial"
            >
              <Facebook size={17} />
            </a>

            <a 
              href={'https://wa.me/' + config.whatsappPhone} 
              target="_blank" 
              rel="noreferrer" 
              className="px-3.5 py-2 rounded-full bg-[#EFE8DC] hover:bg-[#E3D9C6] text-[#241E19] text-xs font-bold flex items-center gap-1.5 transition"
            >
              <WhatsAppIcon size={16} className="text-[#25D366]" />
              <span className="font-semibold hidden sm:inline">{config.whatsappPhone.replace(/^57/, '')}</span>
            </a>

            {authRole && (
              <button onClick={handleLogout} className="px-3 py-2 rounded-full bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold flex items-center gap-1.5 transition" title="Cerrar Sesión">
                <LogOut size={15} />
                <span>Salir</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* BARRA DE NAVEGACIÓN Y FILTROS AJUSTADA PARA MÓVIL */}
      <div className="sticky top-20 z-30 bg-[#FAF7F2] backdrop-blur-md border-b border-[#EAE2D8] py-3 px-4 shadow-2xs">
        <div className="max-w-7xl mx-auto space-y-2.5">
          <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 w-full">
            {categoriasPublicas.map(cat => (
              <a 
                key={cat.nombre} 
                href={`#${cat.id}`}
                onClick={() => setSelectedCategory(cat.nombre)} 
                className={'px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer text-center flex-1 sm:flex-none whitespace-nowrap ' + (categoriaActual.nombre === cat.nombre ? 'bg-[#2D5A27] text-white shadow-xs' : 'bg-white border border-[#D8CFC4] text-stone-700 hover:bg-stone-50')}
              >
                {cat.fija ? '' : (cat.emoji ? cat.emoji + ' ' : '')}{cat.nombre}
              </a>
            ))}
          </div>

        </div>
      </div>

      {currentView === 'public' && (
        <main className="flex-1">
          {/* SECCIÓN HERO */}
          <section className="bg-gradient-to-b from-[#FAF7F2] to-[#F2EDE4] py-12 px-4 border-b border-[#EAE2D8] text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5ECE3] text-[#2D5A27] text-xs font-bold border border-emerald-200">
              <Sparkles size={13} />
              <span>{config.etiquetaHero ?? DEFAULT_CONFIG.etiquetaHero}</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#241E19] leading-tight max-w-4xl mx-auto">
              <TituloResaltado texto={config.heroTitulo ?? DEFAULT_CONFIG.heroTitulo} />
            </h1>

            {(config.heroDescripcion ?? DEFAULT_CONFIG.heroDescripcion) && (
              <p className="font-texto text-sm text-stone-600 max-w-3xl mx-auto leading-relaxed pt-2">
                {config.heroDescripcion}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
              {listaComas(config.etiquetas ?? DEFAULT_CONFIG.etiquetas).map(e => (
                <span key={e} className="px-3 py-1 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-bold shadow-2xs">✓ {e}</span>
              ))}
            </div>

            <div className="pt-4 max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
              <input 
                type="text" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                placeholder="🔍 Buscar por nombre, sabor o ingrediente..." 
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#D8CFC4] text-sm focus:outline-none focus:border-[#2D5A27] shadow-xs" 
              />
            </div>
          </section>

          {/* LISTADO DE PRODUCTOS */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <div id={categoriaActual.id} className="pb-4 scroll-mt-36">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#241E19]">{categoriaActual.fija ? '' : (categoriaActual.emoji ? categoriaActual.emoji + ' ' : '')}{categoriaActual.nombre}</h2>
                <span className="text-xs text-stone-500 font-semibold">{filteredProducts.length} productos</span>
              </div>

              {categoriaActual.descripcion && (
                <div className="mt-2 text-xs text-stone-600 bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200/70 leading-relaxed whitespace-pre-line">
                  <p>{categoriaActual.descripcion}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
              {filteredProducts.map(prod => {
                const selSize = selectedSizes[prod.id] || (prod.sizes && prod.sizes[0] && prod.sizes[0].portions);
                const sizeObj = prod.sizes && prod.sizes.find(s => s.portions === selSize);
                const curPrice = sizeObj ? sizeObj.price : prod.price;

                return (
                  <div key={prod.id} className="bg-white rounded-3xl border border-[#EAE2D8] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group">
                    <div>
                      <div className="relative aspect-square bg-stone-100 overflow-hidden">
                        <img 
                          src={prod.imageUrl} 
                          alt={prod.name} 
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        {!prod.available && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase">Agotado</span>
                          </div>
                        )}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                          <span className={'px-2.5 py-1 rounded-full text-white text-[10px] font-bold shadow-xs ' + (prod.requiresNotice ? 'bg-amber-600' : 'bg-emerald-600')}>
                            {prod.requiresNotice ? ((Number(prod.diasAnticipacion) || 1) > 1 ? (Number(prod.diasAnticipacion) + ' Días Anticipación') : '1 Día Anticipación') : 'Entrega Hoy'}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <h3 className="font-subtitulo font-bold text-lg text-[#241E19] group-hover:text-[#2D5A27] transition">{prod.name}</h3>
                        
                        {llevaTarjeta(prod) && (
                          <p className="text-[11px] font-semibold text-[#8C533C] bg-[#F6EEE6] rounded-lg px-2 py-1">💌 Incluye tarjeta: te pedimos el mensaje por WhatsApp</p>
                        )}

                        {prod.description && (
                          <p className="font-texto text-stone-500 text-xs leading-relaxed">
                            {prod.description}
                          </p>
                        )}

                        <div className="flex flex-wrap gap-1 pt-1">
                          {prod.features && prod.features.map(f => (
                            <span key={f} className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px] font-medium">{f}</span>
                          ))}
                        </div>

                        {prod.sizes && prod.sizes.length > 0 && (
                          <div className="space-y-1 pt-1">
                            <label className="text-[10px] font-bold uppercase text-stone-400 block">{new Set(prod.sizes.map(s => s.price)).size === 1 && prod.sizes.length > 1 ? 'ELIGE TU OPCIÓN:' : 'PORCIÓN / TAMAÑO:'}</label>
                            <select 
                              value={selSize} 
                              onChange={(e) => setSelectedSizes({ ...selectedSizes, [prod.id]: e.target.value })} 
                              className="w-full py-1.5 px-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-800 focus:outline-none focus:border-[#2D5A27]"
                            >
                              {prod.sizes.map(s => <option key={s.portions} value={s.portions}>{new Set(prod.sizes.map(x => x.price)).size === 1 && prod.sizes.length > 1 ? s.portions : s.portions + ' - ' + formatCOP(s.price)}</option>)}
                            </select>
                          </div>
                        )}

                        {prod.sabores && prod.sabores.length > 0 && (
                          <div className="space-y-1 pt-1">
                            <label className="text-[10px] font-bold uppercase text-stone-400 block">SABOR:</label>
                            {saboresDisponibles(prod).length === 0 ? (
                              <p className="text-xs font-semibold text-amber-700 bg-amber-50 rounded-xl px-2 py-1.5">Hoy no hay sabores disponibles 😔</p>
                            ) : (
                              <select
                                value={selectedSabores[prod.id] && saboresDisponibles(prod).some(x => x.nombre === selectedSabores[prod.id]) ? selectedSabores[prod.id] : saboresDisponibles(prod)[0].nombre}
                                onChange={(e) => setSelectedSabores({ ...selectedSabores, [prod.id]: e.target.value })}
                                className="w-full py-1.5 px-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-800 focus:outline-none focus:border-[#2D5A27]"
                              >
                                {saboresDisponibles(prod).map(x => <option key={x.nombre} value={x.nombre}>{x.nombre}</option>)}
                              </select>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 pt-0 border-t border-stone-100 flex items-center justify-between gap-2 mt-3">
                      <div>
                        <span className="text-[10px] text-stone-400 block uppercase font-bold">Precio</span>
                        <span className="text-base font-black text-[#2D5A27]">{formatCOP(curPrice)}</span>
                      </div>
                      <button 
                        onClick={() => handleOrderWhatsApp(prod)} 
                        disabled={!prod.available || (prod.sabores && prod.sabores.length > 0 && saboresDisponibles(prod).length === 0)} 
                        className="px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23481E] disabled:bg-stone-300 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <WhatsAppIcon size={14} />
                        <span>Pedir</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {currentView === 'admin' && (
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full space-y-6">
          <div className="bg-[#1C3A27] text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-900 text-emerald-200 text-xs font-bold">
                <ShieldCheck size={14} />
                <span>Administración Privada</span>
              </div>
              <h2 className="text-2xl font-black font-serif mt-1">Panel Central de Pastelería</h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => setAdminTab('inventario')} className={'px-3.5 py-2 rounded-xl text-xs font-bold transition ' + (adminTab === 'inventario' ? 'bg-white text-[#1C3A27]' : 'bg-emerald-900 text-emerald-100')}>Inventario (CRUD)</button>
              <button onClick={() => setAdminTab('pedidos')} className={'px-3.5 py-2 rounded-xl text-xs font-bold transition ' + (adminTab === 'pedidos' ? 'bg-white text-[#1C3A27]' : 'bg-emerald-900 text-emerald-100')}>Pedidos ({orders.length})</button>
              <button onClick={() => setAdminTab('domicilios')} className={'px-3.5 py-2 rounded-xl text-xs font-bold transition ' + (adminTab === 'domicilios' ? 'bg-white text-[#1C3A27]' : 'bg-emerald-900 text-emerald-100')}>🛵 Domicilios</button>
              <button onClick={() => setAdminTab('calendario')} className={'px-3.5 py-2 rounded-xl text-xs font-bold transition ' + (adminTab === 'calendario' ? 'bg-white text-[#1C3A27]' : 'bg-emerald-900 text-emerald-100')}>Calendario de Entregas</button>
              <button onClick={() => setAdminTab('configuracion')} className={'px-3.5 py-2 rounded-xl text-xs font-bold transition ' + (adminTab === 'configuracion' ? 'bg-white text-[#1C3A27]' : 'bg-emerald-900 text-emerald-100')}>Configuración & Zonas</button>
            </div>
          </div>

          {adminTab === 'inventario' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-stone-900">Catálogo de Productos ({products.length})</h3>
                <button 
                  onClick={() => handleOpenEditProduct(null)} 
                  className="px-4 py-2 rounded-xl bg-[#2D5A27] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-[#23481E] cursor-pointer"
                >
                  <Plus size={15} />
                  <span>Nuevo Producto</span>
                </button>
              </div>

              <input
                type="search"
                value={buscarInventario}
                onChange={(e) => setBuscarInventario(e.target.value)}
                placeholder="🔍 Buscar producto..."
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#2D5A27]"
              />

              <div className="flex flex-wrap gap-1.5">
                {['Todas', ...todasCategorias.map(c => c.nombre)].map(nombre => {
                  const n = nombre === 'Todas' ? products.length : products.filter(p => estaEnCategoria(p, nombre)).length;
                  return (
                    <button key={nombre} onClick={() => setFiltroCatInventario(nombre)} className={'px-3 py-1.5 rounded-full text-xs font-bold transition ' + (filtroCatInventario === nombre ? 'bg-[#2D5A27] text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200')}>
                      {nombre} ({n})
                    </button>
                  );
                })}
              </div>

              {/* Celular: tarjetas con los botones siempre visibles */}
              <div className="md:hidden space-y-2">
                {products
                  .map((prod, idx) => ({ prod, idx }))
                  .filter(({ prod }) => (filtroCatInventario === 'Todas' || estaEnCategoria(prod, filtroCatInventario)) && (!buscarInventario.trim() || prod.name.toLowerCase().includes(buscarInventario.trim().toLowerCase())))
                  .map(({ prod, idx }) => (
                  <div key={prod.id} className="flex items-center gap-3 p-3 rounded-2xl border border-stone-200">
                    <img src={prod.imageUrl} alt={prod.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-stone-900 leading-tight">{prod.name}</p>
                      <p className="text-[11px] text-stone-500">{prod.category} · <span className="font-semibold text-[#2D5A27]">{formatCOP(prod.price)}</span></p>
                      <ChipsSabores prod={prod} />
                      <button onClick={() => handleToggleProduct(prod.id)} className={'mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold ' + (prod.available ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800')}>
                        {prod.available ? 'Disponible' : 'Agotado'}
                      </button>
                    </div>
                    <div className="flex flex-col gap-1.5 shrink-0">
                      <div className="flex gap-1.5">
                        <button onClick={() => handleOpenEditProduct(prod)} className="p-2.5 rounded-xl bg-stone-100 active:bg-stone-200" title="Editar"><Edit2 size={16} /></button>
                        <button onClick={() => handleDeleteProduct(prod.id)} className={'p-2.5 rounded-xl text-xs font-bold flex items-center gap-1 ' + (confirmarBorrarId === prod.id ? 'bg-red-600 text-white' : 'bg-red-50 text-red-600')} title="Eliminar"><Trash2 size={16} />{confirmarBorrarId === prod.id && <span>¿Borrar?</span>}</button>
                      </div>
                      {!buscarInventario.trim() && (
                        <div className="flex gap-1.5 justify-end">
                          <button onClick={() => handleMoveProduct(prod.id, 'up')} disabled={esPrimeroVisible(prod.id)} className="p-1.5 rounded-lg bg-stone-100 disabled:opacity-30" title="Subir"><ArrowUp size={14} /></button>
                          <button onClick={() => handleMoveProduct(prod.id, 'down')} disabled={esUltimoVisible(prod.id)} className="p-1.5 rounded-lg bg-stone-100 disabled:opacity-30" title="Bajar"><ArrowDown size={14} /></button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Computador: tabla */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase">
                    <tr>
                      <th className="p-3">Orden</th>
                      <th className="p-3">Imagen</th>
                      <th className="p-3">Nombre & Categoría</th>
                      <th className="p-3">Precio Base</th>
                      <th className="p-3">Porciones</th>
                      <th className="p-3">Estado</th>
                      <th className="p-3">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products
                      .map((prod, idx) => ({ prod, idx }))
                      .filter(({ prod }) => (filtroCatInventario === 'Todas' || estaEnCategoria(prod, filtroCatInventario)) && (!buscarInventario.trim() || prod.name.toLowerCase().includes(buscarInventario.trim().toLowerCase())))
                      .map(({ prod, idx }) => (
                      <tr key={prod.id} className="hover:bg-stone-50/50">
                        <td className="p-3">
                          <div className="flex items-center gap-1">
                            <button onClick={() => handleMoveProduct(prod.id, 'up')} disabled={esPrimeroVisible(prod.id)} className="p-1 rounded bg-stone-100 hover:bg-stone-200 disabled:opacity-30"><ArrowUp size={12} /></button>
                            <button onClick={() => handleMoveProduct(prod.id, 'down')} disabled={esUltimoVisible(prod.id)} className="p-1 rounded bg-stone-100 hover:bg-stone-200 disabled:opacity-30"><ArrowDown size={12} /></button>
                          </div>
                        </td>
                        <td className="p-3">
                          <img src={prod.imageUrl} alt={prod.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} className="w-10 h-10 rounded-lg object-cover" />
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-stone-900 block">{prod.name}</span>
                          <span className="text-[10px] text-stone-500">{prod.category}</span>
                          <ChipsSabores prod={prod} />
                        </td>
                        <td className="p-3 font-semibold text-[#2D5A27]">{formatCOP(prod.price)}</td>
                        <td className="p-3 text-[11px] text-stone-600">{prod.sizes && prod.sizes.length > 0 ? prod.sizes.map(s => s.portions).join(', ') : 'Precio único'}</td>
                        <td className="p-3">
                          <button onClick={() => handleToggleProduct(prod.id)} className={'px-2.5 py-1 rounded-full text-[10px] font-bold ' + (prod.available ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800')}>
                            {prod.available ? 'Disponible' : 'Agotado'}
                          </button>
                        </td>
                        <td className="p-3 flex items-center gap-2">
                          <button onClick={() => handleOpenEditProduct(prod)} className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200" title="Editar Producto"><Edit2 size={13} /></button>
                          <button onClick={() => handleDeleteProduct(prod.id)} className={'p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ' + (confirmarBorrarId === prod.id ? 'bg-red-600 text-white' : 'bg-red-50 hover:bg-red-100 text-red-600')} title="Eliminar"><Trash2 size={13} />{confirmarBorrarId === prod.id && <span>¿Borrar?</span>}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === 'pedidos' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                <div className="flex flex-wrap gap-1.5">
                  {['Todos', 'Pendiente', 'En Cocina', 'Listo Despacho', 'Entregado', 'Cancelado'].map(st => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={'px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ' + (statusFilter === st ? 'bg-[#2D5A27] text-white shadow-xs' : 'bg-stone-100 text-stone-600 hover:bg-stone-200')}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <button onClick={() => setNewOrderModalOpen(true)} className="px-4 py-2 rounded-xl bg-[#2D5A27] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-[#23481E]">
                  <Plus size={15} />
                  <span>+ Registrar Orden Manual</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-amber-50/80 border-b border-amber-200/60 text-stone-700 font-bold">
                    <tr>
                      <th className="p-3">CÓDIGO / CLIENTE</th>
                      <th className="p-3">PRODUCTOS AGENDADOS</th>
                      <th className="p-3">FECHA & HORA</th>
                      <th className="p-3">DIRECCIÓN & ZONA</th>
                      <th className="p-3">TOTAL</th>
                      <th className="p-3">ESTADO DEL PEDIDO</th>
                      <th className="p-3 text-center">ACCIONES</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOrders.map(ord => (
                      <tr key={ord.id} className="hover:bg-amber-50/30">
                        <td className="p-3">
                          <div className="font-bold text-stone-900">{ord.clientName}</div>
                          <div className="text-stone-500 font-mono text-[11px] flex items-center gap-1 mt-0.5">
                            <span>{ord.code}</span> • 
                            <button 
                              onClick={() => copyToClipboard(ord.clientPhone)}
                              className="text-emerald-700 font-bold hover:underline flex items-center gap-0.5"
                              title="Copiar Teléfono"
                            >
                              <span>{ord.clientPhone}</span>
                              <Copy size={11} />
                            </button>
                          </div>
                        </td>

                        <td className="p-3">
                          {ord.items.map((it, i) => (
                            <div key={i} className="font-medium text-stone-800">
                              x{it.quantity} {it.productName} {it.portion ? '(' + it.portion + ')' : ''}
                            </div>
                          ))}
                          {ord.notes && (
                            <div className="text-[10px] text-amber-800 italic mt-1 bg-amber-50/60 px-2 py-0.5 rounded border border-amber-200/50">
                              Nota: {ord.notes}
                            </div>
                          )}
                        </td>

                        <td className="p-3">
                          <div className="font-medium">📅 {ord.deliveryDate}</div>
                          <div className="text-stone-500">🕒 {ord.deliveryTime}</div>
                        </td>

                        <td className="p-3">
                          <div className="font-medium">📍 {ord.address}</div>
                          <div className="text-stone-500">{ord.zone}</div>
                        </td>

                        <td className="p-3">
                          <div className="font-bold text-[#2D5A27] text-sm">{formatCOP(ord.total)}</div>
                          <div className="text-[10px] font-bold text-stone-400 uppercase">{ord.paymentMethod}</div>
                        </td>

                        <td className="p-3">
                          <select 
                            value={ord.status} 
                            onChange={(e) => actualizarPedido(ord, { status: e.target.value }, '✓ Estado actualizado')} 
                            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-stone-300 bg-white shadow-xs focus:outline-none"
                          >
                            <option value="Pendiente">⌛ Pendiente</option>
                            <option value="En Cocina">👨‍🍳 En Cocina</option>
                            <option value="Listo Despacho">📦 Listo Despacho</option>
                            <option value="Entregado">✅ Entregado</option>
                            <option value="Cancelado">❌ Cancelado</option>
                          </select>
                        </td>

                        <td className="p-3 text-center">
                          <div className="flex justify-center items-center gap-1.5">
                            <a 
                              href={'https://wa.me/' + ord.clientPhone} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition" 
                              title="Abrir Chat de WhatsApp"
                            >
                              💬
                            </a>
                            <a 
                              href={getGoogleCalendarUrl(ord)} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="p-1.5 rounded-lg bg-blue-100 text-blue-800 hover:bg-blue-200 transition" 
                              title="Google Calendar"
                            >
                              📅
                            </a>
                            <button 
                              onClick={() => setSelectedOrderDetail(ord)} 
                              className="p-1.5 rounded-lg bg-stone-100 text-stone-700 hover:bg-stone-200 transition" 
                              title="Ver Detalle Completo"
                            >
                              👁️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab === 'domicilios' && <PanelDomicilios apiAdmin={apiAdmin} showToast={showToast} />}

          {adminTab === 'calendario' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-stone-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#2D5A27] text-xs font-bold border border-emerald-200 mb-1">
                    <Calendar size={13} />
                    <span>Widget</span>
                  </div>
                  <h3 className="font-serif text-3xl font-black text-stone-900">Calendar</h3>
                  <p className="text-xs text-stone-500">Visualiza las fechas de entrega agendadas, sincroniza con Google Calendar o consulta la agenda interactiva.</p>
                </div>

                <a 
                  href={config.calendarEmbedUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs shrink-0"
                >
                  <ExternalLink size={14} />
                  <span>Abrir Google Calendar</span>
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-xl font-bold text-stone-900">
                      Noviembre 2026 <span className="text-xs text-stone-400 font-sans font-normal">({ordenesAgendadas.length} pedidos confirmados)</span>
                    </h4>
                    <div className="flex items-center gap-1">
                      <button className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:bg-stone-50"><ChevronLeft size={16} /></button>
                      <button className="p-2 rounded-xl border border-stone-200 text-stone-500 hover:bg-stone-50"><ChevronRight size={16} /></button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 text-center font-bold text-[11px] text-stone-400 uppercase tracking-wider py-2">
                    <div>DOM</div><div>LUN</div><div>MAR</div><div>MIÉ</div><div>JUE</div><div>VIE</div><div>SÁB</div>
                  </div>

                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 30 }, (_, i) => {
                      const dayNum = i + 1;
                      const dateStr = `2026-11-${dayNum.toString().padStart(2, '0')}`;
                      const hasOrders = daysWithOrders.has(dateStr);
                      const isSelected = selectedCalDateStr === dateStr;

                      return (
                        <button
                          key={dayNum}
                          onClick={() => setSelectedCalDateStr(dateStr)}
                          className={
                            'h-16 rounded-2xl flex flex-col items-center justify-center relative transition cursor-pointer font-bold text-sm border ' +
                            (isSelected ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs ring-2 ring-emerald-500/20' : 
                             hasOrders ? 'border-emerald-300 bg-emerald-50/50 text-stone-900 hover:bg-emerald-100/50' : 
                             'border-stone-100 bg-stone-50/60 text-stone-700 hover:bg-stone-100')
                          }
                        >
                          <span>{dayNum}</span>
                          {hasOrders && (
                            <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200 p-6 flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                      <div>
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">ENTREGAS PROGRAMADAS PARA:</span>
                        <h4 className="font-serif text-xl font-bold text-[#2D5A27]">{selectedCalDateStr}</h4>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {calendarOrdersForDate.length} pedido(s)
                      </span>
                    </div>

                    <div className="py-6">
                      {calendarOrdersForDate.length > 0 ? (
                        <div className="space-y-3">
                          {calendarOrdersForDate.map(ord => (
                            <div key={ord.id} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-stone-900">{ord.clientName} ({ord.code})</span>
                                <span className="text-xs font-bold text-[#2D5A27]">{formatCOP(ord.total)}</span>
                              </div>
                              <p className="text-xs text-stone-600">📍 {ord.address} ({ord.zone})</p>
                              <p className="text-xs text-stone-600">🕒 Hora: {ord.deliveryTime}</p>
                              <div className="text-[11px] text-stone-700 pt-1 border-t border-amber-200/40">
                                {ord.items.map((it, idx) => (
                                  <div key={idx}>• {it.quantity}x {it.productName} {it.portion ? `(${it.portion})` : ''}</div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 space-y-3 text-stone-400">
                          <Calendar size={40} className="mx-auto text-stone-300 stroke-[1.5]" />
                          <p className="text-xs font-semibold text-stone-500 max-w-xs mx-auto leading-relaxed">
                            No hay entregas registradas para esta fecha.
                          </p>
                          <p className="text-[11px] text-stone-400 max-w-xs mx-auto">
                            Haz clic en un día del calendario con indicador verde para ver detalles.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {adminTab === 'configuracion' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1">
                      <span>Solo Jefe</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-stone-900">Configuración de la Pastelería</h3>
                    <p className="text-xs text-stone-500">Personaliza el número de WhatsApp oficial, redes sociales, horarios de atención y el Google Calendar.</p>
                  </div>
                </div>

                <form onSubmit={handleSaveGeneralConfig} className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                      <WhatsAppIcon size={16} className="text-[#25D366]" />
                      <span>Canales de Contacto & WhatsApp de Pedidos</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="font-bold text-stone-700 uppercase tracking-wider block mb-1">NÚMERO DE WHATSAPP (CON CÓDIGO DE PAÍS) *</label>
                        <input 
                          type="text" 
                          value={cfgPhone} 
                          onChange={(e) => setCfgPhone(e.target.value)} 
                          required 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 font-mono text-stone-800" 
                        />
                        <span className="text-[10px] text-stone-400 mt-1 block">A este número llegarán todos los pedidos del catálogo digital.</span>
                      </div>
                      <div>
                        <label className="font-bold text-stone-700 uppercase tracking-wider block mb-1">NOMBRE DEL NEGOCIO</label>
                        <input 
                          type="text" 
                          value={cfgName} 
                          onChange={(e) => setCfgName(e.target.value)} 
                          required 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800 font-semibold" 
                        />
                      </div>
                      <div>
                        <label className="font-bold text-stone-700 uppercase tracking-wider block mb-1 flex items-center gap-1"><Instagram size={13} /> ENLACE DE INSTAGRAM</label>
                        <input 
                          type="text" 
                          value={cfgInsta} 
                          onChange={(e) => setCfgInsta(e.target.value)} 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800" 
                        />
                      </div>
                      <div>
                        <label className="font-bold text-stone-700 uppercase tracking-wider block mb-1 flex items-center gap-1"><Facebook size={13} /> ENLACE DE FACEBOOK</label>
                        <input 
                          type="text" 
                          value={cfgFace} 
                          onChange={(e) => setCfgFace(e.target.value)} 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-stone-100">
                    <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                      <Clock size={16} className="text-[#2D5A27]" />
                      <span>Horarios de Atención Publicados</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div>
                        <label className="font-bold text-stone-700 block mb-1">Lunes a Viernes</label>
                        <input 
                          type="text" 
                          value={cfgMonFri} 
                          onChange={(e) => setCfgMonFri(e.target.value)} 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800" 
                        />
                      </div>
                      <div>
                        <label className="font-bold text-stone-700 block mb-1">Sábados</label>
                        <input 
                          type="text" 
                          value={cfgSat} 
                          onChange={(e) => setCfgSat(e.target.value)} 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800" 
                        />
                      </div>
                      <div>
                        <label className="font-bold text-stone-700 block mb-1">Domingos & Festivos</label>
                        <input 
                          type="text" 
                          value={cfgSun} 
                          onChange={(e) => setCfgSun(e.target.value)} 
                          className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-stone-100">
                    <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                      <Calendar size={16} className="text-[#2D5A27]" />
                      <span>Integración Google Calendar</span>
                    </h4>

                    <div className="text-xs">
                      <label className="font-bold text-stone-700 uppercase tracking-wider block mb-1">URL DE INSERCIÓN (IFRAME EMBED) DE GOOGLE CALENDAR</label>
                      <input 
                        type="text" 
                        value={cfgEmbedUrl} 
                        onChange={(e) => setCfgEmbedUrl(e.target.value)} 
                        className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 font-mono text-stone-800" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="px-6 py-3 rounded-2xl bg-[#2D5A27] text-white text-xs font-bold hover:bg-[#23481E] transition shadow-xs">
                    Guardar Configuración General
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs text-xs">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <Sparkles size={16} className="text-[#2D5A27]" />
                  <span>Categorías del catálogo</span>
                </h3>
                <p className="text-stone-500">Crea categorías de temporada (Amor y Amistad, Halloween, Navidad…), ordénalas y ocúltalas cuando pase la temporada. Para poner productos en una categoría, edita el producto y márcala en <strong>"También mostrarlo en"</strong>. El menú del bot de WhatsApp usa este mismo orden.</p>

                <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
                  <p className="font-bold text-stone-800">➕ Nueva categoría</p>
                  <div className="grid grid-cols-[70px_1fr] gap-2">
                    <input value={nuevaCategoria.emoji} onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, emoji: e.target.value })} placeholder="Emoji" className="p-2.5 rounded-xl border border-stone-300 text-center" />
                    <input value={nuevaCategoria.nombre} onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, nombre: e.target.value })} placeholder="Ej: Amor y Amistad" className="p-2.5 rounded-xl border border-stone-300" />
                  </div>
                  <textarea value={nuevaCategoria.descripcion} onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, descripcion: e.target.value })} rows={2} placeholder="Texto que sale arriba de los productos (opcional)" className="w-full p-2.5 rounded-xl border border-stone-300" />
                  <button type="button" onClick={agregarCategoria} className="px-4 py-2 rounded-xl bg-[#2D5A27] text-white font-bold">Agregar categoría</button>
                </div>

                {borradorCategorias && borradorCategorias.map((c, i) => (
                  <div key={c.id + i} className={'p-3 rounded-2xl border space-y-2 ' + (c.visible === false ? 'border-stone-200 bg-stone-50 opacity-70' : 'border-stone-200')}>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col gap-1">
                        <button type="button" onClick={() => moverCategoria(i, -1)} disabled={i === 0} className="p-1 rounded bg-stone-100 disabled:opacity-30" title="Subir"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moverCategoria(i, 1)} disabled={i === borradorCategorias.length - 1} className="p-1 rounded bg-stone-100 disabled:opacity-30" title="Bajar"><ArrowDown size={12} /></button>
                      </div>
                      {!c.fija && <input value={c.emoji || ''} onChange={(e) => cambiarCategoria(i, 'emoji', e.target.value)} className="w-12 p-2 rounded-xl border border-stone-300 text-center" />}
                      {c.fija
                        ? <span className="flex-1 font-bold text-sm text-stone-900">{c.nombre}</span>
                        : <input value={c.nombre} onChange={(e) => cambiarCategoria(i, 'nombre', e.target.value)} className="flex-1 p-2 rounded-xl border border-stone-300 font-bold" />}
                      <span className="text-[10px] text-stone-500 whitespace-nowrap">{products.filter(p => estaEnCategoria(p, c.nombre)).length} prod.</span>
                      <button type="button" onClick={() => cambiarCategoria(i, 'visible', c.visible === false)} className={'px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ' + (c.visible === false ? 'bg-stone-200 text-stone-600' : 'bg-emerald-100 text-emerald-800')}>{c.visible === false ? 'Oculta' : 'Visible'}</button>
                      {!c.fija && <button type="button" onClick={() => quitarCategoria(i)} className="p-1.5 rounded-lg bg-red-50 text-red-600" title="Eliminar categoría"><Trash2 size={13} /></button>}
                    </div>
                    <textarea value={c.descripcion || ''} onChange={(e) => cambiarCategoria(i, 'descripcion', e.target.value)} rows={2} placeholder="Texto que sale arriba de los productos (opcional)" className="w-full p-2 rounded-xl border border-stone-200 text-[11px]" />
                  </div>
                ))}

                <button type="button" onClick={guardarCategorias} className="w-full py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold">Guardar categorías</button>
              </div>

              <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs text-xs">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <span>❓</span>
                  <span>Preguntas frecuentes del bot</span>
                </h3>
                <p className="text-stone-500">El bot responde solo estas preguntas, aunque el cliente las escriba con otras palabras, y luego le recuerda en qué paso iba su pedido. Si le preguntan algo que no está aquí, le avisa a quien aprueba los pagos para que responda una persona.</p>
                {borradorPreguntas && borradorPreguntas.map((p, i) => (
                  <div key={i} className="p-3 rounded-2xl border border-stone-200 space-y-2">
                    <div className="flex gap-2 items-start">
                      <input value={p.pregunta} onChange={(e) => cambiarPregunta(i, 'pregunta', e.target.value)} placeholder="Pregunta" className="flex-1 p-2 rounded-xl border border-stone-300 font-bold" />
                      <button type="button" onClick={() => setBorradorPreguntas(prev => prev.filter((_, x) => x !== i))} className="p-2 rounded-lg bg-red-50 text-red-600" title="Quitar pregunta"><Trash2 size={13} /></button>
                    </div>
                    <textarea value={p.respuesta} onChange={(e) => cambiarPregunta(i, 'respuesta', e.target.value)} rows={4} placeholder="Respuesta que envía el bot" className="w-full p-2 rounded-xl border border-stone-200" />
                    <input value={p.claves || ''} onChange={(e) => cambiarPregunta(i, 'claves', e.target.value)} placeholder="Palabras clave separadas por coma (ej: diabet, glucosa)" className="w-full p-2 rounded-xl border border-stone-200 text-[11px]" />
                  </div>
                ))}
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setBorradorPreguntas(prev => [...(prev || []), { pregunta: '', respuesta: '', claves: '' }])} className="px-4 py-2.5 rounded-xl bg-stone-100 text-stone-700 font-bold">➕ Agregar pregunta</button>
                  <button type="button" onClick={guardarPreguntas} className="px-5 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold">Guardar preguntas</button>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs text-xs">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <Edit2 size={16} className="text-[#2D5A27]" />
                  <span>Textos de la página y métodos de pago</span>
                </h3>
                {borradorTextos && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        ['anuncio', 'Franja superior (anuncio)'],
                        ['etiquetaHero', 'Etiqueta sobre el título'],
                        ['heroTitulo', 'Título principal (lo que va entre *asteriscos* sale en verde)'],
                        ['heroDescripcion', 'Texto debajo del título (déjalo vacío para no mostrar nada)'],
                        ['etiquetas', 'Etiquetas bajo el título (separadas por coma)'],
                        ['pieDescripcion', 'Descripción en el pie de página'],
                        ['zonasCobertura', 'Zonas de cobertura en el pie (separadas por coma)'],
                        ['hoursMonFri', 'Horario lunes a viernes'],
                        ['hoursSat', 'Horario sábados'],
                        ['hoursSun', 'Domingos y festivos'],
                        ['direccionTienda', '🏪 Dirección de la tienda (el bot se la da a quien recoge)']
                      ].map(([k, etiqueta]) => (
                        <div key={k} className={k === 'heroDescripcion' || k === 'pieDescripcion' ? 'md:col-span-2' : ''}>
                          <label className="font-bold text-stone-700 block mb-1">{etiqueta}</label>
                          {k === 'heroDescripcion' || k === 'pieDescripcion'
                            ? <textarea rows={2} value={borradorTextos[k] || ''} onChange={(e) => setBorradorTextos({ ...borradorTextos, [k]: e.target.value })} className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                            : <input value={borradorTextos[k] || ''} onChange={(e) => setBorradorTextos({ ...borradorTextos, [k]: e.target.value })} className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />}
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-stone-100">
                      <p className="font-bold text-stone-800 mb-1">Métodos de pago</p>
                      <p className="text-[10px] text-stone-400 mb-2">El bot envía estos datos al cliente cuando confirma su pedido. Deja vacío lo que no usen.</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          ['pagoNequi', 'Nequi (número)'],
                          ['pagoBreb', 'Llave Bre-B'],
                          ['pagoTitular', 'Titular de las cuentas']
                        ].map(([k, etiqueta]) => (
                          <div key={k}>
                            <label className="font-bold text-stone-700 block mb-1">{etiqueta}</label>
                            <input value={borradorTextos[k] || ''} onChange={(e) => setBorradorTextos({ ...borradorTextos, [k]: e.target.value })} className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                          </div>
                        ))}
                        {[['pagoBancolombia', 'Bancolombia'], ['pagoDavivienda', 'Davivienda']].map(([k, banco]) => (
                          <div key={k}>
                            <label className="font-bold text-stone-700 block mb-1">{banco}: tipo y número de cuenta</label>
                            <div className="flex gap-2">
                              <select value={borradorTextos[k + 'Tipo'] || 'Ahorros'} onChange={(e) => setBorradorTextos({ ...borradorTextos, [k + 'Tipo']: e.target.value })} className="p-3 rounded-2xl bg-stone-50 border border-stone-200">
                                <option value="Ahorros">Ahorros</option>
                                <option value="Corriente">Corriente</option>
                              </select>
                              <input value={borradorTextos[k] || ''} onChange={(e) => setBorradorTextos({ ...borradorTextos, [k]: e.target.value })} inputMode="numeric" placeholder="Número de cuenta" className="flex-1 min-w-0 p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                            </div>
                          </div>
                        ))}
                        <div className="md:col-span-2">
                          <label className="font-bold text-stone-700 block mb-1">Otros datos de pago (opcional)</label>
                          <textarea rows={2} value={borradorTextos.pagoOtros || ''} onChange={(e) => setBorradorTextos({ ...borradorTextos, pagoOtros: e.target.value })} className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={borradorTextos.pagoEfectivo !== false} onChange={(e) => setBorradorTextos({ ...borradorTextos, pagoEfectivo: e.target.checked })} />
                          <span>Mostrar "Efectivo" en la página</span>
                        </label>
                      </div>
                    </div>

                    <button type="button" onClick={guardarTextos} className="px-5 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold hover:bg-[#23481E]">Guardar textos y pagos</button>
                  </>
                )}
              </div>

              <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs text-xs">
                <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                  <Calendar size={16} className="text-[#2D5A27]" />
                  <span>Avisos de pedidos y calendario</span>
                </h3>
                <p className="text-stone-500">Esto no se muestra en la página pública. Escribe los celulares de 10 dígitos; si son varios, sepáralos con coma.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">✅ WhatsApp que aprueba los pagos</label>
                    <input value={privado.aprobadores} onChange={(e) => setPrivado({ ...privado, aprobadores: e.target.value })} placeholder="Ej: 3001234567" className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                    <p className="text-[10px] text-stone-400 mt-1">Recibe el comprobante y es el único que puede escribir "Aprobar".</p>
                  </div>
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">🧁 WhatsApp de producción (opcional)</label>
                    <input value={privado.produccion} onChange={(e) => setPrivado({ ...privado, produccion: e.target.value })} placeholder="Ej: 3109876543" className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                    <p className="text-[10px] text-stone-400 mt-1">Opcional. Si lo deja vacío, el detalle del pedido para preparar le llega a quien aprueba los pagos.</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="font-bold text-stone-700 block mb-1">📅 Enlace del calendario (script de Google)</label>
                    <input value={privado.calendarioUrl} onChange={(e) => setPrivado({ ...privado, calendarioUrl: e.target.value })} placeholder="https://script.google.com/macros/s/.../exec" className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200 font-mono text-[11px]" />
                  </div>
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">📧 Correos que reciben la invitación</label>
                    <input value={privado.calendarioCorreos} onChange={(e) => setPrivado({ ...privado, calendarioCorreos: e.target.value })} placeholder="marta@gmail.com" className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                  </div>
                  <div>
                    <label className="font-bold text-stone-700 block mb-1">⏰ Recordatorios</label>
                    <select value={privado.recordatorios} onChange={(e) => setPrivado({ ...privado, recordatorios: e.target.value })} className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200">
                      <option value="1440,120">1 día antes y 2 horas antes</option>
                      <option value="1440,60">1 día antes y 1 hora antes</option>
                      <option value="2880,1440,120">2 días antes, 1 día antes y 2 horas antes</option>
                      <option value="120">Solo 2 horas antes</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">📋 Correos que reciben los resúmenes diarios (7 am y 5 pm)</label>
                  <input value={privado.correosResumen || ''} onChange={(e) => setPrivado({ ...privado, correosResumen: e.target.value })} placeholder="camila@gmail.com, marta@gmail.com" className="w-full p-3 rounded-2xl bg-stone-50 border border-stone-200" />
                  <p className="text-[10px] text-stone-400 mt-1">A las 7:00 a. m. llegan los pedidos de hoy y a las 5:00 p. m. los del siguiente día hábil (productos, pedidos y domicilios), a estos correos y al WhatsApp que aprueba los pagos.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={guardarPrivado} className="px-5 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold hover:bg-[#23481E]">Guardar avisos y calendario</button>
                  <button type="button" onClick={() => apiAdmin('/api/resumen-diario?ver=1&momento=manana').then(r => setResumenVista(r.texto)).catch(e => showToast('⚠️ ' + e.message))} className="px-4 py-2.5 rounded-xl bg-stone-100 text-stone-700 font-bold">👀 Ver pedidos de hoy</button>
                  <button type="button" onClick={() => apiAdmin('/api/resumen-diario?ver=1&momento=tarde').then(r => setResumenVista(r.texto)).catch(e => showToast('⚠️ ' + e.message))} className="px-4 py-2.5 rounded-xl bg-stone-100 text-stone-700 font-bold">👀 Ver pedidos del próximo día</button>
                  <button type="button" onClick={() => apiAdmin('/api/resumen-diario?enviar=1&momento=tarde').then(r => showToast(`Resumen: WhatsApp ${r.whatsapp} · correo ${r.correo}`)).catch(e => showToast('⚠️ ' + e.message))} className="px-4 py-2.5 rounded-xl bg-stone-100 text-stone-700 font-bold">📤 Enviar resumen del próximo día ahora</button>
                </div>
                <details className="rounded-2xl border border-stone-200 p-3">
                  <summary className="font-bold text-stone-700 cursor-pointer">🔎 Revisar avisos de WhatsApp</summary>
                  <div className="mt-2 space-y-2">
                    <p className="text-stone-500">Últimos números que le escribieron al bot (el de Camila debe ser igual al de "WhatsApp que aprueba los pagos", sin el 57):</p>
                    {diagnostico.remitentes.length ? diagnostico.remitentes.map(r => (
                      <p key={r.numero} className="font-mono">{String(r.numero).replace(/^57/, '')} <span className="text-stone-400 font-sans">· {new Date(r.cuando).toLocaleString('es-CO')}</span></p>
                    )) : <p className="text-stone-400">Nadie ha escrito todavía.</p>}
                    <p className="text-stone-500 pt-2">Últimos avisos que WhatsApp no dejó enviar:</p>
                    {diagnostico.errores.length ? diagnostico.errores.map((e, i) => (
                      <p key={i} className="text-red-700">{String(e.para).replace(/^57/, '')} · {new Date(e.cuando).toLocaleString('es-CO')} · {/131047|24 hours|re-engagement/i.test(e.detalle) ? 'no le había escrito al bot en las últimas 24 horas' : e.detalle}</p>
                    )) : <p className="text-emerald-700">Ninguno: todos los avisos salieron bien.</p>}
                    <button type="button" onClick={() => setPrivadoCargado(false)} className="px-3 py-1.5 rounded-lg bg-stone-100 font-bold">Actualizar</button>
                  </div>
                </details>
                {resumenVista && (
                  <div className="relative">
                    <button type="button" onClick={() => setResumenVista(null)} className="absolute top-2 right-3 text-stone-400 font-bold">✕</button>
                    <pre className="whitespace-pre-wrap text-[11px] bg-stone-50 border border-stone-200 rounded-2xl p-4 font-sans">{resumenVista.replace(/\*/g, '')}</pre>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs">
                  <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                    <Lock size={16} className="text-amber-600" />
                    <span>Seguridad & Claves de Acceso</span>
                  </h3>
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Nueva Clave Administrador:</label>
                      <input 
                        type="password" 
                        value={newAdminPwd} 
                        onChange={(e) => setNewAdminPwd(e.target.value)} 
                        placeholder="Nueva clave admin..." 
                        className="w-full px-4 py-3 rounded-2xl border border-stone-200 bg-stone-50/50" 
                      />
                      <button 
                        onClick={() => { if (!newAdminPwd.trim()) return; cambiarClaveServidor('admin', newAdminPwd.trim(), () => setNewAdminPwd('')); }} 
                        className="mt-2.5 px-5 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold hover:bg-[#23481E] transition"
                      >
                        Guardar Clave Admin
                      </button>
                    </div>
                    <div className="pt-4 border-t border-stone-100">
                      <label className="font-bold text-stone-700 block mb-1">Nueva Clave Panadero (Cocina):</label>
                      <input 
                        type="password" 
                        value={newPanaderoPwd} 
                        onChange={(e) => setNewPanaderoPwd(e.target.value)} 
                        placeholder="Nueva clave cocina..." 
                        className="w-full px-4 py-3 rounded-2xl border border-stone-200 bg-stone-50/50" 
                      />
                      <button 
                        onClick={() => { if (!newPanaderoPwd.trim()) return; cambiarClaveServidor('panadero', newPanaderoPwd.trim(), () => setNewPanaderoPwd('')); }} 
                        className="mt-2.5 px-5 py-2.5 rounded-xl bg-amber-800 text-white font-bold hover:bg-amber-900 transition"
                      >
                        Guardar Clave Panadero
                      </button>
                    </div>
                  </div>
                </div>

                {/* ZONAS DE COBERTURA SIN PRECIOS FIJOS */}
                <div className="bg-white rounded-3xl border border-stone-200 p-6 space-y-4 shadow-xs">
                  <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
                    <MapPin size={16} className="text-[#2D5A27]" />
                    <span>Zonas de Cobertura de Envío</span>
                  </h3>
                  <p className="text-xs text-stone-500">Barrios y valor del domicilio. El bot busca el barrio en la dirección del cliente. Si el valor es $0 o el barrio no está en la lista, el bot te pide el valor por WhatsApp.</p>

                  <div className="flex items-center gap-2 text-xs">
                    <label className="font-bold text-stone-700">🛵 Recargo por tortas (se suma al domicilio):</label>
                    <input value={cfgRecargo} onChange={(e) => setCfgRecargo(e.target.value)} className="w-24 p-2 rounded-xl bg-stone-50 border border-stone-200" />
                    <button type="button" onClick={() => { const updated = { ...config, recargoTortas: Number(String(cfgRecargo).replace(/\D/g, '')) || 0 }; setConfig(updated); guardarAjustesServidor({ config: updated }).then(ok => { if (ok) showToast('✓ Recargo guardado'); }); }} className="px-3 py-2 rounded-xl bg-[#E5ECE3] text-[#2D5A27] font-bold">Guardar</button>
                  </div>

                  <input type="search" value={buscarZona} onChange={(e) => setBuscarZona(e.target.value)} placeholder="🔍 Buscar barrio..." className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs" />

                  <div className="space-y-2 text-xs max-h-96 overflow-y-auto pr-1">
                    {zones.filter(z => !buscarZona.trim() || (z.name + ' ' + (z.grupo || '')).toLowerCase().includes(buscarZona.trim().toLowerCase())).map(z => (
                      <div key={z.id || z.name} className="flex items-center justify-between p-3 bg-stone-50 rounded-2xl border border-stone-200/80">
                        <span className="font-medium text-stone-800">{z.name} <span className="text-[#2D5A27] font-bold">· {z.price ? formatCOP(Number(z.price)) : 'por confirmar'}</span>{z.grupo && <span className="block text-[10px] text-stone-400">{z.grupo}</span>}</span>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => {
                              const newName = prompt('Nombre de la zona:', z.name);
                              if (newName === null) return;
                              const newPrice = prompt('Valor del domicilio (solo números, 0 = por confirmar):', String(z.price || 0));
                              if (newPrice === null) return;
                              guardarZonas(zones.map(item => item.name === z.name ? { ...item, name: (newName.trim() || z.name), price: Number(String(newPrice).replace(/\D/g, '')) || 0 } : item));
                              showToast('Zona actualizada');
                            }}
                            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition"
                            title="Editar Zona"
                          >
                            ✏️
                          </button>
                          <button 
                            onClick={() => {
                              guardarZonas(zones.filter(item => item.name !== z.name));
                              showToast('Zona eliminada');
                            }}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg font-bold transition"
                            title="Eliminar Zona"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                      const name = prompt('Nombre de la nueva zona o sector (ej. Piedecuesta / Ruitoque):');
                      if (name && name.trim()) {
                        const price = prompt('Valor del domicilio para esta zona (solo números):', '0');
                        guardarZonas([...zones, { id: 'z-' + Date.now(), name: name.trim(), price: Number(String(price || '').replace(/\D/g, '')) || 0 }]);
                        showToast('Nueva zona agregada');
                      }
                    }}
                    className="w-full py-3 border border-dashed border-[#2D5A27] text-[#2D5A27] font-bold text-xs rounded-2xl hover:bg-emerald-50 transition"
                  >
                    + Agregar Nueva Zona de Cobertura
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* FOOTER */}
      <footer className="bg-[#1C1815] text-[#D8D0C5] border-t border-stone-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <span className="font-serif text-lg font-black text-white block">{config.businessName} S.A.S.</span>
            <p className="text-stone-400 leading-relaxed">{config.pieDescripcion ?? DEFAULT_CONFIG.pieDescripcion}</p>
          </div>
          <div className="space-y-2">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">Horario de Atención</span>
            <p className="text-stone-400">{config.hoursMonFri}</p>
            <p className="text-stone-400">{config.hoursSat}</p>
            <p className="text-stone-400">{config.hoursSun}</p>
          </div>
          <div className="space-y-2">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">Zonas de Cobertura</span>
            {listaComas(config.zonasCobertura ?? DEFAULT_CONFIG.zonasCobertura).map(g => (
              <p key={g} className="text-stone-400">
                • {g}
              </p>
            ))}
            <p className="text-[10px] text-amber-400/90 pt-1 italic">
              * El valor exacto del domicilio se calcula según tu barrio al confirmar por WhatsApp.
            </p>
          </div>
          <div className="space-y-3">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">Métodos de Pago</span>
            <div className="flex flex-wrap gap-1.5">
              {(() => {
                const hay = config.pagoNequi || config.pagoDavivienda || config.pagoBancolombia || config.pagoBreb;
                return (
                  <>
                    {(!hay || config.pagoNequi) && <span className="px-2.5 py-1 rounded bg-purple-900 text-white font-bold text-[10px]">NEQUI</span>}
                    {(!hay || config.pagoBancolombia) && <span className="px-2.5 py-1 rounded bg-yellow-800 text-white font-bold text-[10px]">BANCOLOMBIA</span>}
                    {(!hay || config.pagoDavivienda) && <span className="px-2.5 py-1 rounded bg-red-900 text-white font-bold text-[10px]">DAVIVIENDA</span>}
                    {config.pagoBreb && <span className="px-2.5 py-1 rounded bg-sky-900 text-white font-bold text-[10px]">BRE-B</span>}
                    {config.pagoEfectivo !== false && <span className="px-2.5 py-1 rounded bg-emerald-900 text-white font-bold text-[10px]">EFECTIVO</span>}
                  </>
                );
              })()}
            </div>
            <div className="pt-2">
              <button onClick={() => navigateTo('admin')} className="text-stone-600 hover:text-stone-400 text-[10px] cursor-pointer">Acceso interno</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-stone-800/80 py-4 text-center text-[11px] text-stone-500">
          © 2026 {config.businessName} S.A.S. • Bucaramanga, Colombia. Todos los derechos reservados.
        </div>
      </footer>

      {/* MODAL DE CONTRASEÑA */}
      {passwordModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-sm w-full p-6 space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto text-[#2D5A27]">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-base text-stone-900">Acceso Administrativo</h3>
              <p className="text-xs text-stone-500">Ingresa la clave de seguridad para ingresar al panel privado.</p>
            </div>
            <form onSubmit={handleVerifyPassword} className="space-y-3">
              <input 
                type="password" 
                value={passwordInput} 
                onChange={(e) => { setPasswordInput(e.target.value); setPasswordError(''); }} 
                placeholder="Ingresa contraseña..." 
                autoFocus 
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-center tracking-widest text-sm focus:outline-none focus:border-[#2D5A27]" 
              />
              {passwordError && <p className="text-xs text-red-600 font-semibold text-center">{passwordError}</p>}
              <div className="flex gap-2">
                <button type="button" onClick={() => setPasswordModalTarget(null)} className="flex-1 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-600">Cancelar</button>
                <button type="submit" className="flex-1 py-2 rounded-xl bg-[#2D5A27] text-white text-xs font-bold hover:bg-[#23481E] disabled:opacity-60" disabled={verificandoClave}>{verificandoClave ? 'Verificando...' : 'Ingresar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR PRODUCTO */}
      {editingProduct !== null && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-md w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="font-bold text-base text-stone-900">{editingProduct.id && editingProduct.id !== 'NEW_PRODUCT' ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <button onClick={() => setEditingProduct(null)} className="p-1 rounded-lg hover:bg-stone-100 text-stone-400"><X size={18} /></button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Nombre:</label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" />
              </div>
              
              <div>
                <label className="font-bold block mb-1">Descripción del Producto:</label>
                <textarea 
                  rows="3"
                  value={formDescription} 
                  onChange={(e) => setFormDescription(e.target.value)} 
                  placeholder="Describe los ingredientes, masa, endulzante y textura..."
                  className="w-full p-2.5 rounded-xl border border-stone-300 text-xs" 
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Categoría:</label>
                  <select value={formCategory} onChange={(e) => setFormCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-stone-300">
                    {todasCategorias.map(c => <option key={c.nombre} value={c.nombre}>{c.nombre}{c.visible === false ? ' (oculta)' : ''}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1">Precio Base:</label>
                  <input type="number" value={formPrice} onChange={(e) => setFormPrice(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" />
                </div>
              </div>
              
              {todasCategorias.length > 1 && (
                <div>
                  <label className="font-bold block mb-1">También mostrarlo en:</label>
                  <div className="flex flex-wrap gap-1.5">
                    {todasCategorias.filter(c => c.nombre !== formCategory).map(c => {
                      const activo = formExtras.includes(c.nombre);
                      return (
                        <button type="button" key={c.nombre} onClick={() => setFormExtras(activo ? formExtras.filter(x => x !== c.nombre) : [...formExtras, c.nombre])} className={'px-2.5 py-1 rounded-full text-[11px] font-bold border ' + (activo ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-white text-stone-600 border-stone-300')}>
                          {activo ? '✓ ' : ''}{c.nombre}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-stone-500 mt-1">Útil para temporadas: el producto sigue en su categoría y además sale en la de temporada.</p>
                </div>
              )}

              <div>
                <label className="font-bold block mb-1">Foto del producto:</label>
                <div className="flex items-center gap-3">
                  <img
                    src={formImageUrl || FALLBACK_IMG}
                    alt="Vista previa"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
                    className="w-20 h-20 rounded-xl object-cover border border-stone-200 bg-stone-50"
                  />
                  <label className={'flex-1 text-center px-3 py-3 rounded-xl border-2 border-dashed font-bold text-xs cursor-pointer transition ' + (subiendoFoto ? 'border-stone-300 text-stone-400' : 'border-[#2D5A27] text-[#2D5A27] hover:bg-emerald-50')}>
                    {subiendoFoto ? 'Subiendo foto...' : '📷 Subir o cambiar foto'}
                    <input type="file" accept="image/*" onChange={handleSubirFoto} disabled={subiendoFoto} className="hidden" />
                  </label>
                </div>
                <p className="text-[10px] text-stone-400 mt-1">Puedes tomarla con la cámara o elegirla de la galería.</p>
              </div>

              <div className="pt-2 border-t border-stone-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-stone-800">Porciones / Tamaños:</span>
                  <button type="button" onClick={() => setFormSizes([...formSizes, { portions: '', price: formPrice }])} className="px-2 py-1 rounded bg-[#E5ECE3] text-[#2D5A27] font-bold text-[10px] flex items-center gap-1">
                    <Plus size={12} /><span>Agregar Tamaño</span>
                  </button>
                </div>
                {formSizes.length === 0 ? <p className="text-[11px] text-stone-400 italic">Sin tamaños adicionales.</p> : (
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {formSizes.map((sz, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input type="text" value={sz.portions} onChange={(e) => { const u = [...formSizes]; u[i].portions = e.target.value; setFormSizes(u); }} placeholder="Ej: 5 porc" className="flex-1 p-2 rounded-xl border border-stone-300" />
                        <input type="number" value={sz.price} onChange={(e) => { const u = [...formSizes]; u[i].price = e.target.value; setFormSizes(u); }} placeholder="Precio" className="w-24 p-2 rounded-xl border border-stone-300" />
                        <button type="button" onClick={() => setFormSizes(formSizes.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={13} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-stone-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-stone-800">Sabores / variedades (opcional):</span>
                  <button type="button" onClick={() => setFormSabores([...formSabores, { nombre: '', disponible: true }])} className="px-2 py-1 rounded bg-[#E5ECE3] text-[#2D5A27] font-bold text-[10px] flex items-center gap-1">
                    <Plus size={12} /><span>Agregar Sabor</span>
                  </button>
                </div>
                <p className="text-[10px] text-stone-400 mb-2">Ej: frutos rojos / amarillos, o los sabores de helado. Marca "Agotado" lo que no haya; queda así hasta que lo cambies.</p>
                {formSabores.length === 0 ? <p className="text-[11px] text-stone-400 italic">Sin sabores.</p> : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {formSabores.map((sb, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input type="text" value={sb.nombre} onChange={(e) => { const u = [...formSabores]; u[i] = { ...u[i], nombre: e.target.value }; setFormSabores(u); }} placeholder="Ej: Mora" className="flex-1 p-2 rounded-xl border border-stone-300" />
                        <button type="button" onClick={() => { const u = [...formSabores]; u[i] = { ...u[i], disponible: u[i].disponible === false }; setFormSabores(u); }} className={'px-2.5 py-2 rounded-xl text-[10px] font-bold w-24 ' + (sb.disponible !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-500')}>
                          {sb.disponible !== false ? 'Disponible' : 'Agotado'}
                        </button>
                        <button type="button" onClick={() => setFormSabores(formSabores.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"><Trash2 size={13} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={formAvailable} onChange={(e) => setFormAvailable(e.target.checked)} /><span>Disponible</span></label>
                <label className="flex items-center gap-1.5"><span>Anticipación:</span>
                  <select value={formDias} onChange={(e) => setFormDias(Number(e.target.value))} className="p-1.5 rounded-lg border border-stone-300 bg-white">
                    <option value={0}>Entrega el mismo día</option>
                    <option value={1}>1 día</option>
                    <option value={2}>2 días</option>
                    <option value={3}>3 días</option>
                  </select>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={formTarjeta} onChange={(e) => setFormTarjeta(e.target.checked)} /><span>💌 Lleva tarjeta</span></label>
                <label className="flex items-center gap-1.5 cursor-pointer" title="Las tortas lo traen marcado"><input type="checkbox" checked={formRecargo} onChange={(e) => setFormRecargo(e.target.checked)} /><span>🛵 Suma recargo de domicilio</span></label>
                <label className="flex items-center gap-1.5 cursor-pointer" title="Tortas y guacales lo traen marcado"><input type="checkbox" checked={formAnticipo} onChange={(e) => setFormAnticipo(e.target.checked)} /><span>💵 Exige anticipo del 50% (contra entrega)</span></label>
              </div>
              <div className="pt-3 flex gap-2">
                <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 py-2.5 rounded-xl border border-stone-300 font-bold text-stone-600">Cancelar</button>
                <button type="submit" disabled={subiendoFoto} className="flex-1 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold hover:bg-[#23481E] disabled:opacity-60">{subiendoFoto ? 'Esperando foto...' : 'Guardar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETALLE DE PEDIDO */}
      {selectedOrderDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-stone-900 text-base">
                📄 Detalle del Pedido #{selectedOrderDetail.code}
              </h3>
              <button onClick={() => { setSelectedOrderDetail(null); setNotaEnEdicion(null); }} className="text-stone-400 hover:text-stone-600 font-bold">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200/60 space-y-1 text-stone-800">
                <p><strong>Cliente:</strong> {selectedOrderDetail.clientName}</p>
                <p><strong>Teléfono:</strong> {selectedOrderDetail.clientPhone}</p>
                <p><strong>Fecha Entrega:</strong> {selectedOrderDetail.deliveryDate} ({selectedOrderDetail.deliveryTime})</p>
                <p><strong>Dirección:</strong> {selectedOrderDetail.address} - {selectedOrderDetail.zone}</p>
                {notaEnEdicion === null ? (
                  <div className="flex items-start justify-between gap-2 pt-1">
                    <p className="text-amber-900 italic"><strong>Nota:</strong> {selectedOrderDetail.notes || <span className="text-stone-400 not-italic">Sin notas</span>}</p>
                    <button type="button" onClick={() => setNotaEnEdicion(selectedOrderDetail.notes || '')} className="shrink-0 px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 font-bold flex items-center gap-1"><Edit2 size={12} /> Editar nota</button>
                  </div>
                ) : (
                  <div className="pt-1 space-y-2">
                    <label className="font-bold block">Nota del pedido:</label>
                    <textarea value={notaEnEdicion} onChange={(e) => setNotaEnEdicion(e.target.value)} rows={3} autoFocus placeholder="Ej: Alérgica al maní. Entregar en portería." className="w-full p-2.5 rounded-xl border border-amber-300 bg-white" />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => {
                        const nota = notaEnEdicion.trim();
                        actualizarPedido(selectedOrderDetail, { notes: nota });
                        setSelectedOrderDetail({ ...selectedOrderDetail, notes: nota });
                        setNotaEnEdicion(null);
                        showToast('✓ Nota guardada');
                      }} className="px-3 py-1.5 rounded-lg bg-[#2D5A27] text-white font-bold">Guardar nota</button>
                      <button type="button" onClick={() => setNotaEnEdicion(null)} className="px-3 py-1.5 rounded-lg bg-stone-100 text-stone-600 font-bold">Cancelar</button>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-stone-800 mb-2">Ítems y Precios Desglosados:</h4>
                <div className="space-y-2">
                  {selectedOrderDetail.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-stone-50 p-2.5 rounded-xl border border-stone-200/60">
                      <div>
                        <span className="font-bold">{it.productName}</span>
                        {it.portion && <span className="text-stone-500 text-[11px] block">Porción: {it.portion}</span>}
                      </div>
                      <span className="font-bold text-[#2D5A27]">{formatCOP(it.price * it.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-200 pt-3 flex justify-between items-center text-sm font-bold text-[#2D5A27]">
                <span>Total a Pagar:</span>
                <span>{formatCOP(selectedOrderDetail.total)}</span>
              </div>
            </div>

            <button 
              onClick={() => { setSelectedOrderDetail(null); setNotaEnEdicion(null); }} 
              className="w-full mt-4 bg-[#2D5A27] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#23481E] transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* MODAL ORDEN MANUAL */}
      {newOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-md w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="font-bold text-base text-stone-900">+ Registrar Orden Manual</h3>
              <button onClick={() => setNewOrderModalOpen(false)} className="p-1 rounded-lg hover:bg-stone-100 text-stone-400"><X size={18} /></button>
            </div>
            <form onSubmit={handleSaveNewOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div><label className="font-bold block mb-1">Nombre Cliente:</label><input type="text" value={newClientName} onChange={(e) => setNewClientName(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
                <div><label className="font-bold block mb-1">Teléfono:</label><input type="text" value={newClientPhone} onChange={(e) => setNewClientPhone(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
              </div>
              <div><label className="font-bold block mb-1">Dirección Entrega:</label><input type="text" value={newAddress} onChange={(e) => setNewAddress(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block mb-1">Zona Cobertura:</label>
                  <select value={newZone} onChange={(e) => setNewZone(e.target.value)} className="w-full p-2.5 rounded-xl border border-stone-300">
                    {zones.map(z => <option key={z.name} value={z.name}>{z.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1">Método Pago:</label>
                  <select value={newPaymentMethod} onChange={(e) => setNewPaymentMethod(e.target.value)} className="w-full p-2.5 rounded-xl border border-stone-300">
                    <option value="PAGADO NEQUI">PAGADO NEQUI</option>
                    <option value="PAGADO BANCOLOMBIA">PAGADO BANCOLOMBIA</option>
                    <option value="PENDIENTE">PENDIENTE</option>
                    <option value="EFECTIVO">EFECTIVO</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="font-bold block mb-1">Fecha:</label><input type="date" value={newDeliveryDate} onChange={(e) => setNewDeliveryDate(e.target.value)} required className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
                <div><label className="font-bold block mb-1">Hora:</label><input type="text" value={newDeliveryTime} onChange={(e) => setNewDeliveryTime(e.target.value)} placeholder="11:00 AM" required className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
              </div>
              <div>
                <label className="font-bold block mb-1">Producto Principal:</label>
                <select value={newOrderProdId} onChange={(e) => setNewOrderProdId(e.target.value)} className="w-full p-2.5 rounded-xl border border-stone-300">
                  {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.category})</option>)}
                </select>
              </div>
              <div><label className="font-bold block mb-1">Notas Aclaratorias:</label><input type="text" value={newOrderNotes} onChange={(e) => setNewOrderNotes(e.target.value)} placeholder="Ej: Entregar antes de las 4 PM" className="w-full p-2.5 rounded-xl border border-stone-300" /></div>
              <div className="pt-3 flex gap-2">
                <button type="button" onClick={() => setNewOrderModalOpen(false)} className="flex-1 py-2.5 rounded-xl border border-stone-300 font-bold text-stone-600">Cancelar</button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-[#2D5A27] text-white font-bold hover:bg-[#23481E]">Registrar Pedido</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
