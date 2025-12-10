namespace myAgenta.Models; 
public class AgendaTask
{
    public int Id { get; set; }
    public string Metin { get; set; } = string.Empty; // necessary
    public DateOnly Gun { get; set; }
    public bool Yapildi { get; set; }
    public TimeOnly Saat { get; set; }
    public string? Aciklama { get; set; } // not necessary 
}
