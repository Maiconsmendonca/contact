FROM php:8.2-apache


# Instala dependências do sistema e extensões PHP necessárias
RUN apt-get update \
	&& apt-get install -y --no-install-recommends \
		git unzip zip libzip-dev libpng-dev libjpeg-dev libonig-dev libxml2-dev \
	&& docker-php-ext-install pdo pdo_mysql mysqli zip gd mbstring exif pcntl bcmath opcache

# Instala o Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Ativa o mod_rewrite do Apache
RUN a2enmod rewrite

# Copia os arquivos do backend para o container
COPY . /var/www/html/

# Ajusta permissões
RUN chown -R www-data:www-data /var/www/html

# Expõe a porta padrão do Apache
EXPOSE 80

# Configuração do Apache para permitir .htaccess
RUN sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf

WORKDIR /var/www/html

CMD ["apache2-foreground"]