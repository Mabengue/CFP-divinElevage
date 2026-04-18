<x-mail::message>
# Nouveau message depuis le formulaire de contact de Divin Elevage

**Nom :** {{ $name }}<br>
**Email :** {{ $email }}<br>
**Sujet :** {{ $subject }}<br>

**Message :**
{{ $messageContent }}

Merci,<br>
Divin Elevage
</x-mail::message>
