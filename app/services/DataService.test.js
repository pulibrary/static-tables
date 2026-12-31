import { describe, test, expect, vi } from 'vitest';
import Papa from 'papaparse';
import { DataService } from './DataService.js';

describe('DataService', () => {
  describe('fetchData()', () => {
    test('it downloads CSV and passes parsed rows to the callback', () => {
      const expected = [
        {
          ID: '0',
          Date: '19-Jan-00',
          'Auction House': "Christie's East",
          City: 'New York',
          'Sale #': '8337',
          Name: 'American Vision: Painting and Decorative Arts',
          Catalog: "Christie's East-(Firm) Box 6"
        },
        {
          ID: '1',
          Date: '21-Jan-00',
          'Auction House': "Christie's",
          City: 'New York',
          'Sale #': '9314',
          Name: 'Important American Furniture',
          Catalog: "Christie's New York-3 Box 23"
        },
        {
          ID: '2',
          Date: '21-Jan-00',
          'Auction House': "Christie's",
          City: 'New York',
          'Sale #': '9426',
          Name: 'The Joseph and Bathsheba Pope Valuables Cabinet',
          Catalog: "Christie's New York-3 Box 23"
        },
        {
          ID: '3',
          Date: '21-22-Jan-00',
          'Auction House': "Sotheby's",
          City: 'New York',
          'Sale #': '7420',
          Name: 'Important Americana',
          Catalog: "Sotheby's New York-4 Box 35"
        }
      ];
      const csv =
        "ID,Date,Auction House,City,Sale #,Name,Catalog\r\n0,19-Jan-00,Christie's East,New York,8337,American Vision: Painting and Decorative Arts,Christie's East-(Firm) Box 6\r\n1,21-Jan-00,Christie's,New York,9314,Important American Furniture,Christie's New York-3 Box 23\r\n2,21-Jan-00,Christie's,New York,9426,The Joseph and Bathsheba Pope Valuables Cabinet,Christie's New York-3 Box 23\r\n3,21-22-Jan-00,Sotheby's,New York,7420,Important Americana,Sotheby's New York-4 Box 35";

      const url = 'https://example.org/catalogs.csv';
      const callback = vi.fn();
      // Use the real parser with the fixture in place of a network download.
      const parse = Papa.parse;
      const download = vi
        .spyOn(Papa, 'parse')
        .mockImplementationOnce((_, options) =>
          parse(csv, { ...options, download: false })
        );

      try {
        DataService.fetchData(url, callback);

        expect(download).toHaveBeenCalledWith(
          url,
          expect.objectContaining({ download: true, header: true })
        );
        expect(callback).toHaveBeenCalledWith(expected);
      } finally {
        download.mockRestore();
      }
    });
  });
});
