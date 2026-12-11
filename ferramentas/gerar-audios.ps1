# Gera um arquivo de audio para cada frase das aulas, usando o Azure Speech.
# So cria os audios que faltam e apaga os que nao sao mais usados.
#
# Ver quantas frases faltam (nao usa a chave e nao gasta cota):
#   powershell -ExecutionPolicy Bypass -File ferramentas\gerar-audios.ps1 -SoContar
#
# Gerar os audios:
#   $env:AZURE_SPEECH_KEY = "sua chave"
#   powershell -ExecutionPolicy Bypass -File ferramentas\gerar-audios.ps1

param(
  [string]$Regiao = 'brazilsouth',
  [string]$Voz = 'pt-BR-FranciscaNeural',
  [string]$Velocidade = '-10%',
  [int]$PausaMs = 3200,
  [string]$Endereco = '',
  [switch]$SoContar
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$utf8 = New-Object System.Text.UTF8Encoding($false)
$raiz = Split-Path $PSScriptRoot -Parent
$pasta = Join-Path $raiz 'audio'
if (-not $Endereco) { $Endereco = "https://$Regiao.tts.speech.microsoft.com/cognitiveservices/v1" }

function Ler-Frases {
  $edge = @("$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") |
    Where-Object { Test-Path $_ } | Select-Object -First 1
  if (-not $edge) { throw 'Microsoft Edge nao encontrado.' }
  $pagina = 'file:///' + ((Join-Path $PSScriptRoot 'frases.html') -replace '\\', '/')
  $saida = [IO.Path]::GetTempFileName()
  $perfil = Join-Path ([IO.Path]::GetTempPath()) ('acolhe-edge-' + [guid]::NewGuid())
  try {
    $argumentos = @('--headless', '--disable-gpu', "--user-data-dir=`"$perfil`"", '--virtual-time-budget=5000', '--dump-dom', "`"$pagina`"")
    Start-Process -FilePath $edge -ArgumentList $argumentos -RedirectStandardOutput $saida -WindowStyle Hidden -Wait
    $html = [IO.File]::ReadAllText($saida, $utf8)
  } finally {
    Remove-Item $saida -Force -ErrorAction SilentlyContinue
    Remove-Item $perfil -Recurse -Force -ErrorAction SilentlyContinue
  }
  $m = [regex]::Match($html, 'FRASES:([A-Za-z0-9+/=]+):FIM')
  if (-not $m.Success) { throw 'Nao foi possivel ler as frases. Confira se ha erro de digitacao em conteudo/novas-aulas.js.' }
  $json = $utf8.GetString([Convert]::FromBase64String($m.Groups[1].Value))
  return @($json | ConvertFrom-Json)
}

function Nome-Arquivo([string]$texto) {
  $sha = [Security.Cryptography.SHA1]::Create()
  $h = $sha.ComputeHash($utf8.GetBytes("$Voz|$Velocidade|$texto"))
  return (-join ($h[0..7] | ForEach-Object { $_.ToString('x2') })) + '.mp3'
}

function Texto-Json([string]$t) {
  return '"' + $t.Replace('\', '\\').Replace('"', '\"') + '"'
}

$frases = Ler-Frases
$itens = foreach ($f in $frases) { [pscustomobject]@{ Texto = [string]$f; Arquivo = (Nome-Arquivo $f) } }
$faltam = @($itens | Where-Object { -not (Test-Path (Join-Path $pasta $_.Arquivo)) })
$letras = ($faltam | ForEach-Object { $_.Texto.Length } | Measure-Object -Sum).Sum
if (-not $letras) { $letras = 0 }
Write-Output "Frases nas aulas: $($itens.Count). Audios a gerar: $($faltam.Count) ($letras caracteres)."
if ($SoContar) { return }

if ($faltam.Count -gt 0 -and -not $env:AZURE_SPEECH_KEY) {
  Write-Output ''
  Write-Output 'Cole a chave (Key 1) com o botao direito do mouse e aperte Enter.'
  Write-Output 'A chave nao aparece na tela enquanto voce cola. Isso e normal.'
  $segura = Read-Host -AsSecureString 'Chave'
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)
  try { $env:AZURE_SPEECH_KEY = ([Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
  if (-not $env:AZURE_SPEECH_KEY) { throw 'Nenhuma chave foi colada.' }
}

# Confere se a voz existe nesta regiao antes de comecar.
if ($faltam.Count -gt 0 -and $Endereco -like '*.tts.speech.microsoft.com*') {
  $lista = "https://$Regiao.tts.speech.microsoft.com/cognitiveservices/voices/list"
  try {
    $vozes = Invoke-RestMethod -Uri $lista -Headers @{ 'Ocp-Apim-Subscription-Key' = $env:AZURE_SPEECH_KEY } -UseBasicParsing
  } catch {
    if ($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 401) { throw 'A chave ou a regiao do Azure nao foi aceita.' }
    throw "Nao foi possivel consultar as vozes: $($_.Exception.Message)"
  }
  if (-not ($vozes | Where-Object { $_.ShortName -eq $Voz })) {
    $br = ($vozes | Where-Object { $_.Locale -eq 'pt-BR' } | ForEach-Object { $_.ShortName }) -join ', '
    throw "A voz $Voz nao existe nesta regiao. Vozes pt-BR disponiveis: $br"
  }
  Write-Output "Voz confirmada: $Voz"
}

$n = 0
foreach ($item in $faltam) {
  $n++
  $texto = [Security.SecurityElement]::Escape($item.Texto)
  $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='pt-BR'><voice xml:lang='pt-BR' name='$Voz'><prosody rate='$Velocidade'>$texto</prosody></voice></speak>"
  $destino = Join-Path $pasta $item.Arquivo
  $temp = "$destino.tmp"
  $cabecalhos = @{
    'Ocp-Apim-Subscription-Key' = $env:AZURE_SPEECH_KEY
    'X-Microsoft-OutputFormat'  = 'audio-24khz-48kbitrate-mono-mp3'
  }
  for ($tentativa = 1; ; $tentativa++) {
    try {
      Invoke-WebRequest -Uri $Endereco -Method Post -Headers $cabecalhos -ContentType 'application/ssml+xml' `
        -Body $utf8.GetBytes($ssml) -UserAgent 'acolhe-audios' -OutFile $temp -UseBasicParsing
      break
    } catch {
      $codigo = 0
      $detalhe = ''
      if ($_.Exception.Response) {
        $codigo = [int]$_.Exception.Response.StatusCode
        try {
          $leitor = New-Object IO.StreamReader($_.Exception.Response.GetResponseStream())
          $detalhe = $leitor.ReadToEnd()
        } catch {}
      }
      Remove-Item $temp -Force -ErrorAction SilentlyContinue
      if ($codigo -eq 401) { throw 'A chave ou a regiao do Azure nao foi aceita.' }
      if ($codigo -eq 429 -and $tentativa -le 5) {
        Write-Output 'Limite do plano atingido. Aguardando 60 segundos...'
        Start-Sleep -Seconds 60
        continue
      }
      throw "Falha ao gerar a frase '$($item.Texto)': erro $codigo. Resposta do Azure: $detalhe"
    }
  }
  Move-Item $temp $destino -Force
  Write-Output "[$n/$($faltam.Count)] $($item.Texto)"
  if ($n -lt $faltam.Count) { Start-Sleep -Milliseconds $PausaMs }
}

# Atualiza o indice que o site consulta e remove audios sem uso.
$linhas = $itens | ForEach-Object { (Texto-Json $_.Texto) + ':' + (Texto-Json $_.Arquivo) }
[IO.File]::WriteAllText((Join-Path $pasta 'indice.js'), "var AUDIOS={`n" + ($linhas -join ",`n") + "`n};`n", $utf8)
$usados = @($itens | ForEach-Object { $_.Arquivo })
Get-ChildItem $pasta -Filter *.mp3 | Where-Object { $usados -notcontains $_.Name } | Remove-Item -Force
Write-Output 'Pronto. Publique a pasta audio no GitHub.'
