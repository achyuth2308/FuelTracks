$client = New-Object System.Net.Sockets.TcpClient
$client.Connect("127.0.0.1", 5055)
$stream = $client.GetStream()
$writer = New-Object System.IO.StreamWriter($stream)
$packet = '$10,867322035109198,A,050518,142656,1720.5075,N,07833.4035,E,7,1,323,04,20,1,1,0,0,0,01.5820,117.52,14.61,L#'
$writer.WriteLine($packet)
$writer.Flush()
Start-Sleep -Seconds 1
$client.Close()
Write-Host "Packet sent"