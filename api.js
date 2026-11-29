export const consultarCep = async (cep) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {signal: controller.signal});
    if (!response.ok) throw new Error('Não foi possível consultar o serviço. Tente novamente.');
    const data = await response.json();
    if (data.erro) throw new Error('CEP não encontrado. Confira os números.');
    return data;
  } catch (error) {
    if (error.name === 'AbortError' || error instanceof TypeError) throw new Error('Falha na conexão. Tente novamente.');
    throw error;
  } finally { clearTimeout(timeout); }
};
