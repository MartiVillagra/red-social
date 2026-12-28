import React, { useEffect, useEffectEvent, useState } from "react"

function ListaPosts({ users }) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getPosts = async () => {
            try {
                setLoading(true)
                setError(null)

                const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                if (!response.ok) {
                    throw new Error('No se pudieron encontrar los posts')
                }

                const data = await response.json();
                setPosts(data)
            } catch (error) {
                console.error(error)
                setError(error.message)
            }
            finally {
                setLoading(false)
            }
        }
        getPosts();
    }, [])

    return (
        <section className="bg-white rounded-xl shadow-sm p-5 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Posts de Rolling</h2>
            {
                loading && (
                    <p className="text-gray-500">
                        Cargando publicaciones....
                    </p>
                )
            }

            {
                error && (
                    <p className='text-red-700'>
                        {error}
                    </p>
                )
            }

            {
                !loading && !error && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 wrap-break-word">
                        {posts.map((post) => {
                            const usuario = users.find(
                                (user) => user.id === post.userId
                            );
                            return (<div
                                key={post.id}
                                className='border border-gray-200 rounded-lg p-3'>

                                <div className='flex items-center gap-2 mb-3'>

                                    <div className='w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 text-sm shrink-0'>
                                        {usuario?.name?.charAt(0)}
                                    </div>

                                    <h3 className='font-semibold text-gray-800'>
                                        {usuario?.name || 'Cargando usuario...'}
                                    </h3>

                                </div>

                                <h3 className='font-semibold text-gray-800'>
                                    {post.title}
                                </h3>

                                <p className='text-sm text-gray-500'>
                                    {post.body}
                                </p>

                            </div>)
                        }

                        )}
                    </div>
                )
            }
        </section>
    )
}

export default ListaPosts