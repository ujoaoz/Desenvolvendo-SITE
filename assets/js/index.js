// Função do menu hamburguer
function active(){
    const menu = document.getElementById("menu-h")
    const element = document.querySelector(".header-links")

    if(menu.checked){
        element.style.transform = 'translateX(0%)';
    } else{
        element.style.transform = 'translateX(100%)';
    }
}

// ========== FUNÇÕES DE GEOLOCALIZAÇÃO E BUSCA DE CEP ==========

// Elementos do DOM
const searchForm = document.getElementById('searchForm');
const locationInput = document.getElementById('locationInput');
const useLocationBtn = document.getElementById('useLocationBtn');
const locationBtnText = document.getElementById('locationBtnText');
const searchBtn = document.getElementById('searchBtn');
const locationResult = document.getElementById('locationResult');
const errorMessage = document.getElementById('errorMessage');

let currentLocation = null;

// Função para mostrar mensagem de resultado
function showResult(message) {
    if (locationResult) {
        locationResult.textContent = message;
        locationResult.classList.add('show');
    }
    if (errorMessage) {
        errorMessage.classList.remove('show');
    }
}

// Função para mostrar mensagem de erro
function showError(message) {
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
    }
    if (locationResult) {
        locationResult.classList.remove('show');
    }
}

// Função para buscar CEP usando a API ViaCEP
async function searchCEP(cep) {
    // Remove caracteres não numéricos
    const cleanCEP = cep.replace(/\D/g, '');
    
    if (cleanCEP.length !== 8) {
        showError('CEP inválido. Digite um CEP com 8 dígitos.');
        return;
    }

    try {
        if (searchBtn) searchBtn.disabled = true;
        
        const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
        const data = await response.json();

        if (data.erro) {
            showError('CEP não encontrado. Verifique e tente novamente.');
            return;
        }

        currentLocation = {
            cep: data.cep,
            endereco: `${data.logradouro}, ${data.bairro}`,
            cidade: data.localidade,
            estado: data.uf,
            complemento: data.complemento || '',
            bairro: data.bairro,
            logradouro: data.logradouro
        };

        showResult(`📍 Localização encontrada: ${currentLocation.endereco}, ${currentLocation.cidade} - ${currentLocation.estado}`);
        
        // Aqui você pode redirecionar para a página de resultados ou fazer outra ação
        console.log('Localização atual:', currentLocation);
        
        // Exemplo: redirecionar para página de busca com parâmetros
        // window.location.href = `cachorros.html?cidade=${currentLocation.cidade}&estado=${currentLocation.estado}`;

    } catch (error) {
        showError('Erro ao buscar CEP. Verifique sua conexão e tente novamente.');
        console.error('Erro ao buscar CEP:', error);
    } finally {
        if (searchBtn) searchBtn.disabled = false;
    }
}

// Função para obter endereço a partir de coordenadas usando OpenStreetMap (Nominatim)
async function getCEPFromCoordinates(lat, lon) {
    try {
        // Usando a API do Nominatim (OpenStreetMap) - Gratuita e sem necessidade de API key
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`,
            {
                headers: {
                    'Accept-Language': 'pt-BR'
                }
            }
        );
        const data = await response.json();

        if (data.address) {
            const address = data.address;
            
            currentLocation = {
                endereco: `${address.road || address.suburb || address.neighbourhood || ''}, ${address.suburb || address.neighbourhood || ''}`,
                cidade: address.city || address.town || address.village || address.municipality || '',
                estado: address.state || '',
                cep: address.postcode || 'CEP não disponível',
                bairro: address.suburb || address.neighbourhood || '',
                pais: address.country || 'Brasil',
                coordenadas: { lat, lon }
            };

            showResult(`📍 Localização atual: ${currentLocation.endereco.trim()}, ${currentLocation.cidade} - ${currentLocation.estado}`);
            
            // Preenche o input com o CEP (se disponível)
            if (address.postcode && locationInput) {
                locationInput.value = address.postcode.replace(/\D/g, '');
            }

            console.log('Localização obtida:', currentLocation);
            
            // Se tiver CEP, busca informações completas na ViaCEP
            if (address.postcode) {
                const cepLimpo = address.postcode.replace(/\D/g, '');
                if (cepLimpo.length === 8) {
                    await searchCEP(cepLimpo);
                }
            }

        } else {
            showError('Não foi possível obter o endereço completo da sua localização.');
        }

    } catch (error) {
        showError('Erro ao buscar endereço. Verifique sua conexão e tente novamente.');
        console.error('Erro ao buscar endereço:', error);
    }
}

// Função para usar geolocalização do navegador
function useGeolocation() {
    if (!navigator.geolocation) {
        showError('Seu navegador não suporta geolocalização. Por favor, atualize seu navegador.');
        return;
    }

    if (useLocationBtn) useLocationBtn.disabled = true;
    if (locationBtnText) locationBtnText.textContent = 'Obtendo localização...';

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            console.log('Coordenadas obtidas:', latitude, longitude);
            await getCEPFromCoordinates(latitude, longitude);
            
            if (useLocationBtn) useLocationBtn.disabled = false;
            if (locationBtnText) locationBtnText.textContent = 'Usar minha localização';
        },
        (error) => {
            let message = 'Erro ao obter localização. ';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    message += 'Você negou a permissão de localização. Por favor, permita o acesso nas configurações do navegador.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message += 'Localização indisponível no momento.';
                    break;
                case error.TIMEOUT:
                    message += 'Tempo esgotado ao tentar obter localização.';
                    break;
                default:
                    message += 'Erro desconhecido ao obter localização.';
            }
            showError(message);
            console.error('Erro de geolocalização:', error);
            
            if (useLocationBtn) useLocationBtn.disabled = false;
            if (locationBtnText) locationBtnText.textContent = 'Usar minha localização';
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Função para buscar endereço por texto (usando Nominatim)
async function searchByAddress(address) {
    try {
        if (searchBtn) searchBtn.disabled = true;
        
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&addressdetails=1&limit=1&countrycodes=br`,
            {
                headers: {
                    'Accept-Language': 'pt-BR'
                }
            }
        );
        const data = await response.json();

        if (data && data.length > 0) {
            const result = data[0];
            const addr = result.address;
            
            currentLocation = {
                endereco: result.display_name,
                cidade: addr.city || addr.town || addr.village || addr.municipality || '',
                estado: addr.state || '',
                cep: addr.postcode || 'CEP não disponível',
                coordenadas: { lat: result.lat, lon: result.lon }
            };

            showResult(`📍 Localização encontrada: ${currentLocation.endereco}`);
            console.log('Localização encontrada:', currentLocation);

            // Se encontrou CEP, busca mais detalhes
            if (addr.postcode) {
                const cepLimpo = addr.postcode.replace(/\D/g, '');
                if (cepLimpo.length === 8) {
                    await searchCEP(cepLimpo);
                }
            }

        } else {
            showError('Nenhum resultado encontrado para este endereço. Tente com um CEP.');
        }

    } catch (error) {
        showError('Erro ao buscar endereço. Verifique sua conexão e tente novamente.');
        console.error('Erro ao buscar endereço:', error);
    } finally {
        if (searchBtn) searchBtn.disabled = false;
    }
}

// Event Listeners
if (useLocationBtn) {
    useLocationBtn.addEventListener('click', useGeolocation);
}

if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = locationInput.value.trim();

        if (!input) {
            showError('Por favor, digite um CEP ou endereço.');
            return;
        }

        // Verifica se é um CEP (somente números ou formato 00000-000)
        if (/^\d{5}-?\d{3}$/.test(input)) {
            searchCEP(input);
        } else {
            // Se não for CEP, busca por endereço
            searchByAddress(input + ', Brasil');
        }
    });
}

// Formata CEP automaticamente enquanto digita
if (locationInput) {
    locationInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 5) {
            value = value.slice(0, 5) + '-' + value.slice(5, 8);
        }
        e.target.value = value;
    });
}

// Função para obter a localização salva
function getCurrentLocation() {
    return currentLocation;
}

// Exporta funções para uso em outras páginas (se necessário)
window.getCurrentLocation = getCurrentLocation;
window.searchCEP = searchCEP;
window.useGeolocation = useGeolocation;