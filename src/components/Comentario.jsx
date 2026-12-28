import React, { useState } from 'react'

function Comentario() {
    const [comentarios, setComentarios] = useState([{ id: 1, autor: 'Martina', texto: '¡No es tan difícil como creí!' }]
    );
    const [textoComentario, setTextoComentario] = useState('');
    function agregarComentario() {
        if (!textoComentario.trim()) return;
        setComentarios([...comentarios, { id: comentarios.length + 1, autor: 'Martina', texto: textoComentario.trim() }]);
        setTextoComentario('');
    }
    return (
        <section className='flex flex-col border-t border-gray-300 my-4 '>
            <h3 className='my-3 font-semibold'>Comentarios ({comentarios.length})</h3>
            <div className='flex flex-row items-center gap-2'>
                <div className='w-10 h-10 rounded-full bg-fuchsia-200 flex items-center justify-center text-fuchsia-950 font bold'>
                    MA
                </div>
                <input type="text" value={textoComentario} onChange={(e) => setTextoComentario(e.target.value)} placeholder='Escribí un comentario...' className='flex-1 border rounded-md border-gray-400 p-2 min-w-0' />
                <button className='border-0 bg-emerald-400 text-amber-50 p-2 rounded-md font-semibold ' onClick={agregarComentario}>📤 Comentar</button>
            </div>
            <div className='flex flex-col gap-2 mt-4 '>
                {comentarios.map((comentario) => (
                    <div
                        key={comentario.id}
                        className='flex flex-row items-start gap-2 bg-rose-50 p-3 rounded-md border border-rose-100'
                    >
                        <div className='w-8 h-8 rounded-full bg-fuchsia-200 flex items-center justify-center text-fuchsia-950 text-sm shrink-0'>
                            {comentario.autor.slice(0, 2).toUpperCase()}
                        </div>
                        <div className='flex flex-col min-w-0 flex-1'>
                            <div className='flex flex-row items-baseline'>
                                <h6 className='font-semibold mr-2'>{comentario.autor}</h6>
                                <span className='text-xs text-gray-500'>Hace 2 horas</span>
                            </div>
                            <p className='text-sm text-gray-800 wrap-break-word'>
                                {comentario.texto}
                            </p>
                            <div className='flex flex-row'>
                                <p className='text-xs'>❤️ Me gusta • Responder</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Comentario