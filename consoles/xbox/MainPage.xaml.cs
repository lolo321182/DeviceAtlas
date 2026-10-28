using System;
using Windows.Devices.Power;
using Windows.Storage;
using Windows.System.Profile;
using Windows.UI.Xaml;
using Windows.UI.Xaml.Controls;

namespace DeviceAtlasXbox
{
    public sealed partial class MainPage : Page
    {
        public MainPage() { InitializeComponent(); }
        private void ScanClick(object sender, RoutedEventArgs args)
        {
            string family;
            try { family = AnalyticsInfo.VersionInfo.DeviceFamily; }
            catch (Exception) { family = "Non disponible"; }
            string battery = "Non disponible";
            try
            {
                var data = Battery.AggregateBattery.GetReport();
                if (data.RemainingCapacityInMilliwattHours.HasValue && data.FullChargeCapacityInMilliwattHours.HasValue && data.FullChargeCapacityInMilliwattHours.Value > 0)
                {
                    double charge = 100.0 * data.RemainingCapacityInMilliwattHours.Value / data.FullChargeCapacityInMilliwattHours.Value;
                    if (charge >= 0 && charge <= 100) battery = Math.Round(charge, 1) + " % (charge déclarée)";
                }
            }
            catch (Exception) { /* Platform may not expose a battery. */ }
            Result.Text = "Famille système : " + family + "\nBatterie : " + battery + "\nÉtat des composants et virus : non analysés.\nHeure de lecture (UTC) : " + DateTime.UtcNow.ToString("u");
        }
        private async void LicenseClick(object sender, RoutedEventArgs args)
        {
            try
            {
                var file = await StorageFile.GetFileFromApplicationUriAsync(new Uri("ms-appx:///Assets/LICENSE.md"));
                License.Text = await FileIO.ReadTextAsync(file);
            }
            catch (Exception) { License.Text = "Conditions indisponibles dans ce paquet. Consultez LICENSE.md dans le projet."; }
        }
    }
}
